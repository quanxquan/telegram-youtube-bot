import TelegramBot from 'node-telegram-bot-api';

export const sendTypingAction = (bot: TelegramBot, chatId: number) => {
  return bot.sendChatAction(chatId, 'typing');
};

export const formatMessage = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ');
};

export const isCommand = (text: string): boolean => {
  return text.startsWith('/');
};

export const extractCommand = (text: string): string => {
  return text.split(' ')[0].substring(1);
};

export const isYouTubeUrl = (text: string): boolean => {
  const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)/;
  return youtubeRegex.test(text);
};

export const extractVideoId = (url: string): string | null => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)([^&\n?#]+)/);
  return match ? match[1] : null;
};