import TelegramBot from 'node-telegram-bot-api';

export const setupCommands = (bot: TelegramBot) => {
  // /start 命令
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const welcomeText = `
🎬 欢迎使用 YouTube 视频下载机器人！

✨ 功能特性：
• 📥 YouTube 视频下载
• 🎯 支持最高 720p 画质
• ⏱️ 支持最长 10 分钟视频
• 📊 文件大小限制 50MB
• 🧹 自动清理临时文件

🚀 使用方法：
直接发送 YouTube 链接即可下载，例如：
https://www.youtube.com/watch?v=xxxxx

📝 发送 /help 查看详细帮助
    `;
    bot.sendMessage(chatId, welcomeText);
  });

  // /help 命令
  bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    const helpText = `
📖 详细帮助信息：

🎬 YouTube 视频下载：
• 支持 youtube.com 和 youtu.be 格式
• 自动选择最佳音视频质量
• 支持最高 720p 分辨率
• 最长支持 10 分钟视频
• 最大文件 50MB

📝 命令列表：
/start - 开始使用机器人
/help - 查看此帮助信息  
/ping - 测试机器人状态

⚠️ 使用限制：
• 仅支持公开视频
• 不支持年龄限制视频
• 不支持直播内容
• 下载时间取决于视频大小

💡 小贴士：
• 下载大视频时请耐心等待
• 如遇问题可重新发送链接重试
    `;
    bot.sendMessage(chatId, helpText);
  });

  // /ping 命令
  bot.onText(/\/ping/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, '🏓 Pong! 机器人运行正常\n✅ YouTube 下载功能已就绪');
  });
};