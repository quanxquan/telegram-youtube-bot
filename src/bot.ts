import TelegramBot from 'node-telegram-bot-api';
import { config } from './config/config';
import { handleMessage } from './handlers/messageHandler';
import { setupCommands } from './commands';

class TelegramBotApp {
  private bot: TelegramBot;

  constructor() {
    this.bot = new TelegramBot(config.BOT_TOKEN, { 
      polling: {
        interval: 300,
        autoStart: false
      }
    });
    this.init();
  }

  private async init() {
    try {
      // 设置命令
      setupCommands(this.bot);
      
      // 消息处理
      this.bot.on('message', (msg) => {
        handleMessage(msg, this.bot);
      });
      
      // 错误处理
      this.bot.on('error', (error) => {
        console.error('Bot error:', error);
      });

      // 轮询错误处理
      this.bot.on('polling_error', (error: any) => {
        console.error('Polling error:', error);
        if (error.code === 'ETELEGRAM' && error.message?.includes('409')) {
          console.log('检测到冲突，等待 10 秒后重试...');
          setTimeout(() => {
            console.log('重新启动轮询...');
            this.bot.startPolling();
          }, 10000);
        }
      });

      // 启动轮询
      await this.bot.startPolling();
      console.log('Telegram bot is running...');
      console.log('支持功能: YouTube 视频分析');

    } catch (error) {
      console.error('Bot 初始化失败:', error);
    }
  }

  // 优雅关闭
  public async shutdown() {
    try {
      await this.bot.stopPolling();
      console.log('Bot 已停止');
    } catch (error) {
      console.error('停止 Bot 时出错:', error);
    }
  }
}

const botApp = new TelegramBotApp();

// 处理程序退出
process.on('SIGINT', async () => {
  console.log('收到 SIGINT 信号，正在关闭...');
  await botApp.shutdown();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('收到 SIGTERM 信号，正在关闭...');
  await botApp.shutdown();
  process.exit(0);
});