import TelegramBot from 'node-telegram-bot-api';
import { YouTubeDownloader } from '../utils/youtubeDownloader';
import { isYouTubeUrl } from '../utils/helpers';

const downloader = new YouTubeDownloader();
const MAX_FILE_SIZE_MB = 50; // Telegram 最大文件限制

export const handleYouTubeDownload = async (bot: TelegramBot, chatId: number, url: string) => {
  let processingMessage: TelegramBot.Message | null = null;
  let filePath: string | null = null;

  try {
    // 发送处理消息
    await bot.sendChatAction(chatId, 'typing');
    processingMessage = await bot.sendMessage(chatId, '🔍 正在获取视频信息...');

    // 获取视频信息
    const videoInfo = await downloader.getVideoInfo(url);
    if (!videoInfo) {
      await bot.editMessageText('❌ 无法获取视频信息，请检查链接是否正确', {
        chat_id: chatId,
        message_id: processingMessage.message_id
      });
      return;
    }

    // 检查视频时长
    if (videoInfo.lengthSeconds > 600) {
      await bot.editMessageText('❌ 视频时长超过10分钟，无法下载', {
        chat_id: chatId,
        message_id: processingMessage.message_id
      });
      return;
    }

    // 显示视频信息并开始下载
    const infoText = `
📹 视频信息：
📝 标题: ${videoInfo.title}
⏱️ 时长: ${videoInfo.duration}

⬇️ 开始下载...（请耐心等待）
    `;
    await bot.editMessageText(infoText, {
      chat_id: chatId,
      message_id: processingMessage.message_id
    });

    // 下载视频
    await bot.sendChatAction(chatId, 'upload_video');
    filePath = await downloader.downloadVideo(url);
    
    if (!filePath) {
      await bot.editMessageText('❌ 视频下载失败，可能是视频不可用或格式不支持', {
        chat_id: chatId,
        message_id: processingMessage.message_id
      });
      return;
    }

    // 检查文件大小
    const fileSize = downloader.getFileSize(filePath);
    if (fileSize > MAX_FILE_SIZE_MB) {
      await bot.editMessageText(`❌ 视频文件过大 (${fileSize.toFixed(1)}MB)，Telegram 限制为 ${MAX_FILE_SIZE_MB}MB`, {
        chat_id: chatId,
        message_id: processingMessage.message_id
      });
      downloader.cleanupFile(filePath);
      return;
    }

    // 发送视频文件
    await bot.editMessageText('📤 正在上传视频...', {
      chat_id: chatId,
      message_id: processingMessage.message_id
    });

    await bot.sendVideo(chatId, filePath, {
      caption: `📹 ${videoInfo.title}\n⏱️ ${videoInfo.duration}\n📊 ${fileSize.toFixed(1)}MB`
    });

    // 删除处理消息
    await bot.deleteMessage(chatId, processingMessage.message_id);
    
    // 清理临时文件
    setTimeout(() => {
      if (filePath) {
        downloader.cleanupFile(filePath);
      }
    }, 10000); // 10秒后删除文件

  } catch (error) {
    console.error('YouTube 下载错误:', error);
    
    const errorMessage = error instanceof Error ? error.message : '未知错误';
    const responseText = `❌ 下载失败: ${errorMessage}`;
    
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
    if (filePath) {
      downloader.cleanupFile(filePath);
    }
  }
};