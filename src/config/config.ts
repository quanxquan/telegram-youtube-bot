import dotenv from 'dotenv';

// 加载 .env 文件中的变量到 process.env
dotenv.config();

export const config = {
  BOT_TOKEN: process.env.BOT_TOKEN || '', // 读取 BOT_TOKEN 环境变量
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000
};

// 检查必需的环境变量
if (!config.BOT_TOKEN) {
  throw new Error('BOT_TOKEN is required in .env file');
}