# 贡献指南 🤝

感谢你对 Telegram YouTube 下载机器人项目的关注！我们欢迎任何形式的贡献。

## 📋 贡献方式

### 🐛 报告问题
- 使用 [GitHub Issues](https://github.com/your-username/telegram-youtube-bot/issues) 报告 Bug
- 提供详细的错误描述和重现步骤
- 包含相关的日志信息和环境配置

### 💡 功能建议  
- 通过 Issues 提出新功能建议
- 详细描述功能需求和使用场景
- 讨论实现方案的可行性

### 🔧 代码贡献
1. **Fork 项目**
2. **创建功能分支** (`git checkout -b feature/AmazingFeature`)
3. **提交更改** (`git commit -m 'Add some AmazingFeature'`)
4. **推送到分支** (`git push origin feature/AmazingFeature`)
5. **创建 Pull Request**

## 🛠️ 开发环境设置

```bash
# 克隆你的 Fork
git clone https://github.com/your-username/telegram-youtube-bot.git
cd telegram-youtube-bot

# 安装依赖
npm install

# 复制环境变量模板
cp .env.example .env
# 编辑 .env 添加你的 Bot Token

# 启动开发服务器
npm run dev
```

## 📝 代码规范

### TypeScript 规范
- 使用 TypeScript 进行开发
- 遵循项目现有的类型定义
- 为新功能添加适当的类型注解

### 命名规范
- **变量和函数**：camelCase (`getUserInfo`)
- **类名**：PascalCase (`YouTubeDownloader`)
- **常量**：UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- **文件名**：camelCase (`messageHandler.ts`)

### 代码风格
```typescript
// ✅ 推荐
const handleMessage = async (msg: TelegramBot.Message, bot: TelegramBot) => {
  const chatId = msg.chat.id;
  const text = msg.text || '';
  
  if (text && isYouTubeUrl(text)) {
    await handleYouTubeDownload(bot, chatId, text);
    return;
  }
};

// ❌ 不推荐
function handleMessage(msg,bot){
  var chatId=msg.chat.id
  var text=msg.text||''
  if(text&&isYouTubeUrl(text)){
    handleYouTubeDownload(bot,chatId,text)
    return
  }
}
```

## 🧪 测试要求

### 功能测试
- 测试新功能的核心逻辑
- 验证边界情况和错误处理
- 确保现有功能不受影响

### 测试内容
```bash
# 基本功能测试
npm run dev

# 在 Telegram 中测试：
# 1. /start 命令
# 2. /help 命令  
# 3. /ping 命令
# 4. 发送 YouTube 链接
# 5. 发送普通消息
```

## 📁 项目结构说明

```
src/
├── bot.ts                 # 🤖 机器人主入口
├── config/                # ⚙️ 配置管理
├── handlers/              # 💬 消息和事件处理
├── commands/              # 🎯 命令处理
├── utils/                 # 🛠️ 工具函数
└── types/                 # 📝 类型定义
```

### 添加新功能时

1. **处理器** → `src/handlers/` - 新的消息处理逻辑
2. **命令** → `src/commands/` - 新的机器人命令  
3. **工具** → `src/utils/` - 通用工具函数
4. **类型** → `src/types/` - TypeScript 类型定义

## 📋 Pull Request 清单

提交 PR 前请确认：

- [ ] 代码遵循项目风格规范
- [ ] 添加了必要的类型注解
- [ ] 功能经过充分测试
- [ ] 更新了相关文档
- [ ] 提交信息清晰明确
- [ ] 没有破坏现有功能

## 🔍 代码审查流程

1. **自动检查** - TypeScript 编译和基本语法
2. **功能验证** - 核心功能是否正常工作
3. **代码质量** - 代码风格和最佳实践
4. **安全检查** - 潜在的安全问题
5. **性能评估** - 对整体性能的影响

## 🚀 发布流程

### 版本发布
1. 更新 `package.json` 中的版本号
2. 更新 `CHANGELOG.md` 记录变更
3. 创建 Git Tag (`git tag v1.x.x`)
4. 推送到主分支

### 部署流程
- **开发环境** - 自动部署测试版本
- **预生产环境** - 功能验证和集成测试
- **生产环境** - 正式版本发布

## 📞 联系方式

如有疑问，请通过以下方式联系：

- 📧 **Email**: your-email@example.com
- 💬 **Issues**: [GitHub Issues](https://github.com/your-username/telegram-youtube-bot/issues)
- 📱 **Telegram**: @your-telegram-username

---

再次感谢你的贡献！🎉