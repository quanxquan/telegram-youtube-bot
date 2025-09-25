# 🎬 Telegram YouTube 下载机器人

一个功能强大的 Telegram 机器人，专门用于下载 YouTube 视频。支持高质量视频下载，智能格式选择，并具有完善的安全限制。

## ✨ 功能特性

### 🎯 核心功能
- 📥 **YouTube 视频下载** - 支持 `youtube.com` 和 `youtu.be` 格式
- 🎨 **智能画质选择** - 自动选择最佳音视频质量（最高 720p）
- ⚡ **实时状态更新** - 下载进度实时反馈
- 🧹 **自动文件清理** - 下载完成后自动清理临时文件

### 🛡️ 安全限制
- ⏱️ **时长限制** - 最长支持 10 分钟视频
- 📊 **文件大小限制** - 最大 50MB（Telegram 限制）
- 🔒 **内容过滤** - 自动检测年龄限制和私有视频
- 🚫 **错误处理** - 详细的错误提示和用户指导

### 💬 用户体验
- 🤖 **简单易用** - 直接发送链接即可下载
- 📱 **友好界面** - 清晰的命令和帮助信息
- 🎯 **智能识别** - 自动识别 YouTube 链接
- 💡 **实用提示** - 详细的使用指导和限制说明

## 🚀 快速开始

### 📋 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0
- TypeScript >= 4.5.0

### 🔧 安装步骤

1. **克隆项目**
```bash
git clone <your-repo-url>
cd telegram-youtube-bot
```

2. **安装依赖**
```bash
npm install
```

3. **配置环境变量**
```bash
cp .env.example .env
```

编辑 `.env` 文件：
```env
BOT_TOKEN=你的机器人Token
NODE_ENV=development
```

4. **获取 Telegram Bot Token**
   - 联系 [@BotFather](https://t.me/BotFather) 创建新机器人
   - 获取 Bot Token 并填入 `.env` 文件

5. **启动开发服务器**
```bash
npm run dev
```

6. **构建生产版本**
```bash
npm run build
npm start
```

## 📖 使用指南

### 🤖 机器人命令

| 命令 | 描述 |
|------|------|
| `/start` | 显示欢迎信息和功能介绍 |
| `/help` | 查看详细帮助和使用说明 |
| `/ping` | 测试机器人运行状态 |

### 📥 下载视频

1. **发送 YouTube 链接**
   ```
   https://www.youtube.com/watch?v=xxxxx
   或
   https://youtu.be/xxxxx
   ```

2. **机器人自动处理**
   - 🔍 验证链接有效性
   - 📊 获取视频信息
   - ⏱️ 检查时长限制
   - ⬇️ 下载视频文件
   - 📤 发送到聊天

### ✅ 支持的视频格式

- **时长**：≤ 10 分钟
- **大小**：≤ 50MB
- **画质**：最高 720p
- **格式**：MP4（音视频合并）
- **来源**：YouTube 公开视频

## 🏗️ 项目结构

```
telegram-youtube-bot/
├── src/
│   ├── bot.ts                 # 机器人主入口
│   ├── config/
│   │   └── config.ts         # 配置管理
│   ├── handlers/
│   │   ├── messageHandler.ts # 消息处理器
│   │   └── simpleYoutubeHandler.ts # YouTube 处理器
│   ├── commands/
│   │   └── index.ts          # 命令处理
│   ├── utils/
│   │   ├── helpers.ts        # 工具函数
│   │   └── youtubeDownloader.ts # 下载工具类
│   └── types/
│       └── index.ts          # 类型定义
├── temp/                     # 临时文件目录
├── dist/                     # 编译输出目录
├── .env                      # 环境变量配置
├── .gitignore               # Git 忽略文件
├── package.json             # 项目依赖
├── tsconfig.json           # TypeScript 配置
└── README.md               # 项目文档
```

## 🛠️ 开发指南

### 📦 主要依赖

```json
{
  "dependencies": {
    "node-telegram-bot-api": "^0.64.0",
    "ytdl-core": "^4.11.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/node-telegram-bot-api": "^0.64.7",
    "@types/node": "^20.8.0",
    "typescript": "^5.2.2",
    "ts-node": "^10.9.1",
    "nodemon": "^3.0.1"
  }
}
```

### 🔄 开发脚本

```bash
# 开发模式（热重载）
npm run dev

# 构建项目
npm run build

# 生产模式
npm start

# 类型检查
npm run build
```

### 🎯 核心模块说明

#### 🤖 Bot 主程序 (`src/bot.ts`)
- 机器人初始化和配置
- 事件监听和错误处理
- 轮询冲突解决

#### 💬 消息处理器 (`src/handlers/messageHandler.ts`)
- 消息类型识别
- YouTube 链接检测
- 普通消息回复

#### 🎬 YouTube 处理器 (`src/handlers/simpleYoutubeHandler.ts`)
- 视频信息获取
- 下载流程管理
- 文件处理和清理

#### ⚙️ 配置管理 (`src/config/config.ts`)
- 环境变量加载
- 配置验证
- 默认值设置

## 🚀 部署指南

### 🌐 Heroku 部署

1. **准备 Heroku**
```bash
# 安装 Heroku CLI
# 登录 Heroku
heroku login
```

2. **创建应用**
```bash
heroku create your-bot-name
```

3. **配置环境变量**
```bash
heroku config:set BOT_TOKEN=你的机器人Token
heroku config:set NODE_ENV=production
```

4. **部署应用**
```bash
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

5. **启动服务**
```bash
heroku ps:scale web=1
```

### 📁 需要的文件

确保项目根目录包含：

**Procfile**
```
web: npm start
```

**package.json** (生产脚本)
```json
{
  "scripts": {
    "start": "node dist/bot.js"
  }
}
```

## ⚠️ 注意事项

### 🚫 限制说明
- **时长限制**：超过 10 分钟的视频将被拒绝
- **大小限制**：超过 50MB 的文件无法发送
- **私有视频**：无法下载私有或年龄限制视频
- **地区限制**：某些地区限制的视频可能无法访问

### 🔒 安全提醒
- 不要泄露你的 Bot Token
- 定期清理临时文件
- 监控服务器资源使用
- 遵守 YouTube 服务条款

### 📈 性能优化
- 下载的视频会自动清理
- 使用流式下载减少内存占用
- 智能格式选择平衡质量和大小

## 🐛 常见问题

### Q: 机器人无响应？
A: 检查 Bot Token 是否正确，确保网络连接正常

### Q: 下载失败？
A: 检查视频是否为公开视频，时长是否超过限制

### Q: 文件过大？
A: 尝试下载更短的视频，或等待 Telegram 支持更大文件

### Q: 部署到 Heroku 后无法工作？
A: 确保环境变量配置正确，检查 Heroku 日志

## 📝 更新日志

### v1.0.0 (2025-09-25)
- ✨ 初始版本发布
- 🎬 YouTube 视频下载功能
- 🛡️ 安全限制和错误处理
- 📱 完善的用户界面
- 🚀 支持 Heroku 部署

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📞 联系方式

如果你有任何问题或建议，请通过以下方式联系：

- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/telegram-youtube-bot/issues)

---

⭐ 如果这个项目对你有帮助，请给个星星支持一下！