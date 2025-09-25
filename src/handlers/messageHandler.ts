import TelegramBot from 'node-telegram-bot-api';
import { MessageContext } from '../types';
import { isYouTubeUrl } from '../utils/helpers';
import { handleYouTubeDownload } from './simpleYoutubeHandler';

export const handleMessage = async (msg: TelegramBot.Message, bot: TelegramBot) => {
  const chatId = msg.chat.id;
  const text = msg.text || '';
  const userId = msg.from?.id || 0;
  
  const context: MessageContext = {
    chatId,
    userId,
    text,
    firstName: msg.from?.first_name,
    lastName: msg.from?.last_name
  };

  console.log(`收到消息来自 ${context.firstName}: ${text}`);

  // 检查是否是 YouTube 链接
  if (text && isYouTubeUrl(text)) {
    console.log('检测到 YouTube 链接，开始处理...');
    await handleYouTubeDownload(bot, chatId, text);
    return;
  }

  // 处理其他消息
  if (text && !text.startsWith('/')) {
    await bot.sendMessage(chatId, `你发送了: ${text}\n\n🎬 发送 YouTube 链接我可以帮你下载视频！\n💡 发送 /help 查看详细功能介绍`);
  }
};