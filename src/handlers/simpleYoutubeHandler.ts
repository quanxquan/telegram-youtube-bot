import TelegramBot from 'node-telegram-bot-api';
import ytdl from 'ytdl-core';
import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream';
import { promisify } from 'util';

const pipelineAsync = promisify(pipeline);

// 配置常量
const MAX_DURATION_SECONDS = 600; // 10分钟限制
const MAX_FILE_SIZE_MB = 50; // Telegram 文件大小限制
const TEMP_DIR = path.join(process.cwd(), 'temp');

// 确保临时目录存在
const ensureTempDir = () => {
  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
  }
};

// 格式化时长
const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

// 获取文件大小（MB）
const getFileSizeMB = (filePath: string): number => {
  try {
    const stats = fs.statSync(filePath);
    return stats.size / (1024 * 1024);
  } catch (error) {
    return 0;
  }
};

// 清理临时文件
const cleanupFile = (filePath: string) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`已删除临时文件: ${path.basename(filePath)}`);
    }
  } catch (error) {
    console.error('删除文件失败:', error);
  }
};

export const handleYouTubeDownload = async (bot: TelegramBot, chatId: number, url: string) => {
  let processingMessage: TelegramBot.Message | null = null;
  let filePath: string | null = null;

  try {
    console.log('开始处理 YouTube 链接:', url);
    
    // 验证 URL
    if (!ytdl.validateURL(url)) {
      await bot.sendMessage(chatId, '❌ 这不是一个有效的 YouTube 链接');
      return;
    }

    // 发送处理消息
    await bot.sendChatAction(chatId, 'typing');
    processingMessage = await bot.sendMessage(chatId, '🔍 正在获取视频信息...');

    // 获取视频信息
    const info = await ytdl.getInfo(url);
    const videoDetails = info.videoDetails;
    
    const title = videoDetails.title;
    const durationSeconds = parseInt(videoDetails.lengthSeconds);
    const formattedDuration = formatDuration(durationSeconds);
    
    // 检查视频时长
    if (durationSeconds > MAX_DURATION_SECONDS) {
      await bot.editMessageText(`❌ 视频时长过长 (${formattedDuration})，最大支持 ${MAX_DURATION_SECONDS / 60} 分钟`, {
        chat_id: chatId,
        message_id: processingMessage.message_id
      });
      return;
    }

    // 显示视频信息
    const infoText = `
📹 视频信息：
📝 标题: ${title}
⏱️ 时长: ${formattedDuration}
👤 作者: ${videoDetails.author.name}

⬇️ 开始下载...（请耐心等待）
    `;
    
    await bot.editMessageText(infoText, {
      chat_id: chatId,
      message_id: processingMessage.message_id
    });

    // 确保临时目录存在
    ensureTempDir();

    // 生成文件名
    const timestamp = Date.now();
    const safeTitle = title.replace(/[^\w\s-]/g, '').substring(0, 50);
    const fileName = `${safeTitle}_${timestamp}.mp4`;
    filePath = path.join(TEMP_DIR, fileName);

    // 下载视频
    await bot.sendChatAction(chatId, 'upload_video');
    
    // 选择合适的格式（音频+视频，最高720p）
    const format = ytdl.chooseFormat(info.formats, {
      quality: 'highestvideo',
      filter: format => 
        format.hasVideo && 
        format.hasAudio && 
        format.container === 'mp4' &&
        (format.height || 0) <= 720
    });

    if (!format) {
      // 如果没找到合适格式，使用默认
      const stream = ytdl(url, {
        quality: 'highest',
        filter: 'audioandvideo'
      });
      await pipelineAsync(stream, fs.createWriteStream(filePath));
    } else {
      const stream = ytdl(url, { format });
      await pipelineAsync(stream, fs.createWriteStream(filePath));
    }

    // 检查文件大小
    const fileSize = getFileSizeMB(filePath);
    if (fileSize > MAX_FILE_SIZE_MB) {
      await bot.editMessageText(
        `❌ 文件过大 (${fileSize.toFixed(1)}MB)，Telegram 限制为 ${MAX_FILE_SIZE_MB}MB\n\n💡 建议尝试更短的视频`, 
        {
          chat_id: chatId,
          message_id: processingMessage.message_id
        }
      );
      cleanupFile(filePath);
      return;
    }

    // 发送视频
    await bot.editMessageText('📤 正在上传视频...', {
      chat_id: chatId,
      message_id: processingMessage.message_id
    });

    await bot.sendVideo(chatId, filePath, {
      caption: `📹 ${title}\n⏱️ ${formattedDuration}\n👤 ${videoDetails.author.name}\n� ${fileSize.toFixed(1)}MB`,
      duration: durationSeconds,
      width: format?.width,
      height: format?.height
    });

    // 删除处理消息
    await bot.deleteMessage(chatId, processingMessage.message_id);
    
    // 延迟清理文件
    setTimeout(() => {
      if (filePath) cleanupFile(filePath);
    }, 10000); // 10秒后删除

    console.log(`视频下载完成: ${title} (${fileSize.toFixed(1)}MB)`);

  } catch (error) {
    console.error('YouTube 下载错误:', error);
    
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    let responseText = '❌ 下载失败';
    
    if (errorMessage.includes('Video unavailable')) {
      responseText = '❌ 视频不可用，可能是私有视频或已被删除';
    } else if (errorMessage.includes('age-restricted')) {
      responseText = '❌ 年龄限制视频，无法下载';
    } else if (errorMessage.includes('no such file')) {
      responseText = '❌ 临时文件访问失败，请重试';
    } else {
      responseText = `❌ 下载失败: ${errorMessage}`;
    }
    
    if (processingMessage) {
      try {
        await bot.editMessageText(responseText, {
          chat_id: chatId,
          message_id: processingMessage.message_id
        });
      } catch {
        await bot.sendMessage(chatId, responseText);
      }
    } else {
      await bot.sendMessage(chatId, responseText);
    }

    // 清理文件
    if (filePath) cleanupFile(filePath);
  }
};