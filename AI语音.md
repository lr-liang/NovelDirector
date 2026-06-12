# 第一阶段提示词（Node.js 本地 AI 配音网页）

目标：

> 开发一个本地运行的 AI 配音网页应用。  
> 用户输入文字后，系统自动生成中文 AI 语音并在线播放。

后端技术要求：

- Node.js
    
- TypeScript
    
- Fastify
    
- 使用 pnpm
    
- ESM 模式
    
- async/await
    
- edge-tts
    

前端技术要求：

- Vue3
    
- Vite
    
- TypeScript
    

功能要求：

1. 页面包含：
    
    - 多行文本输入框
        
    - “生成语音”按钮
        
    - audio 播放器
        
    - 下载 MP3 按钮
        
    - 声音角色选择器
        
2. 用户输入文字后：
    
    - 前端调用 `/api/tts`
        
    - 后端使用 edge-tts 生成 mp3
        
    - 返回音频流
        
    - 前端自动播放
        
3. 默认语音：
    
    - `zh-CN-XiaoxiaoNeural`
        
4. 支持切换语音：
    
    - `zh-CN-XiaoxiaoNeural`
        
    - `zh-CN-YunxiNeural`
        
    - `zh-CN-YunjianNeural`
        
5. 项目结构要求：
    

```txt
apps/
  web/
  server/
```

6. server 要求：
    
    - Fastify
        
    - TypeScript
        
    - service 分层
        
    - routes 分层
        
    - 环境变量配置
        
    - 自动生成临时 mp3 文件
        
    - 自动清理临时文件
        
    - 正确处理中文文本
        
7. web 要求：
    
    - Vue3 Composition API
        
    - Pinia
        
    - axios
        
    - AI SaaS 风格 UI
        
    - 深色模式
        
    - 响应式布局
        
8. 额外功能：
    
    - 支持复制文本
        
    - 支持字数统计
        
    - 支持生成状态 loading
        
    - 支持错误提示
        
9. 输出要求：
    
    - 完整项目代码
        
    - 完整目录结构
        
    - package.json
        
    - pnpm-workspace.yaml
        
    - README
        
    - .env.example
        
10. README 中说明：
    

- 如何安装 pnpm
    
- 如何启动项目
    
- 如何开发
    
- 如何构建
    
- 如何访问网页
    

11. 不允许只给代码片段。
    
12. 输出完整可运行项目。
    

---

# 第二阶段提示词（Node.js AI 文案生成 + TTS 平台）

目标：

> 开发一个 AI 文案生成 + AI 配音平台。

用户输入主题：

```txt
帮我写一段关于 AI 未来发展的演讲稿
```

系统自动：

```txt
LLM生成文案
↓
MiMo-TTS生成语音
↓
网页播放
```

后端技术要求：

- Node.js
    
- TypeScript
    
- NestJS
    
- pnpm
    
- ESM
    
- OpenAI SDK
    
- OpenAI-compatible API
    

前端技术要求：

- Vue3
    
- Vite
    
- TypeScript
    
- Element Plus
    

AI要求：

- 支持：
    
    - DeepSeek
        
    - OpenRouter
        
    - OpenAI-compatible
        

TTS要求：

- MiMo-TTS
    
- 支持未来替换：
    
    - Edge-TTS
        
    - ElevenLabs
        

功能要求：

1. 页面功能：
    
    - 输入主题
        
    - 选择文风
        
    - 选择语音角色
        
    - 生成文案
        
    - 自动生成语音
        
    - 在线播放
        
    - 下载 MP3
        
    - 保存历史记录
        
2. 文风支持：
    
    - 演讲稿
        
    - 小说
        
    - 视频解说
        
    - 情感文案
        
    - 新闻播报
        
3. 语音角色支持：
    
    - 女声
        
    - 男声
        
    - 新闻播音
        
    - 温柔
        
    - 活泼
        
4. 后端工作流：
    

```txt
用户输入主题
↓
调用 LLM API
↓
生成文案
↓
调用 MiMo-TTS
↓
返回 mp3
```

5. 后端架构要求：
    
    - Controller
        
    - Service
        
    - Module
        
    - ConfigModule
        
    - DTO
        
    - Logger
        
    - Exception Filter
        
    - Axios 封装
        
    - AI Provider 抽象层
        
    - TTS Provider 抽象层
        
6. 要求：
    
    - 使用 `.env`
        
    - 支持切换模型
        
    - 支持切换 TTS
        
    - async/await
        
    - 支持流式返回
        
    - 支持错误处理
        
    - 支持请求日志
        
7. 数据存储：
    
    - SQLite
        
    - Prisma ORM
        
8. 前端要求：
    
    - AI SaaS 风格
        
    - 深色模式
        
    - 卡片布局
        
    - Markdown 渲染
        
    - 音频播放器组件
        
    - 历史记录页面
        
9. Docker要求：
    
    - Dockerfile
        
    - docker-compose
        
    - 开发环境
        
    - 生产环境
        
10. README 中包含：
    

- DeepSeek 配置
    
- OpenRouter 配置
    
- MiMo API 配置
    
- Docker 部署方式
    

11. 输出完整可运行项目。
    
12. 不允许伪代码。
    
13. 不允许省略代码。
    

---

# 第三阶段提示词（Node.js 实时语音 AI Agent）

目标：

> 开发一个类似 ChatGPT Voice 的实时语音 AI Agent。

实现流程：

```txt
用户说话
↓
Whisper语音识别
↓
LLM推理
↓
TTS实时播报
↓
支持连续语音对话
```

后端技术要求：

- Node.js
    
- TypeScript
    
- NestJS
    
- WebSocket
    
- Socket.IO
    
- WebRTC
    
- pnpm
    
- ESM
    
- async/await
    

前端技术要求：

- Vue3
    
- Vite
    
- TypeScript
    
- Web Audio API
    
- MediaRecorder API
    

AI要求：

- Whisper ASR
    
- DeepSeek/OpenAI-compatible
    
- MiMo-TTS
    
- Edge-TTS（备用）
    

功能要求：

1. 用户点击“开始对话”
    
2. 浏览器录音
    
3. 实时上传音频流
    
4. 后端调用 Whisper
    
5. 转文字
    
6. 调用 LLM
    
7. 获取回答
    
8. 调用 TTS
    
9. 返回音频流
    
10. 前端实时播放
    

要求支持：

- 连续语音对话
    
- 上下文记忆
    
- 打断机制（interrupt）
    
- 低延迟
    
- 流式输出
    
- 实时字幕
    
- 实时语音播放
    

高级要求：

1. 实现：
    
    - VAD（静音检测）
        
    - 流式 Whisper
        
    - 流式 LLM 输出
        
    - 流式 TTS
        
    - 边生成边播报
        
2. 支持：
    
    - 多角色声音
        
    - 情绪语音
        
    - 语音切换
        
    - 会话管理
        
3. UI要求：
    
    - 类似 ChatGPT Voice
        
    - 动态音波动画
        
    - 实时字幕
        
    - 对话气泡
        
    - 深色模式
        
    - 移动端适配
        
4. 后端架构：
    
    - Gateway
        
    - Module
        
    - Service
        
    - Provider 抽象层
        
    - SessionManager
        
    - AudioStreamManager
        
    - WebSocket事件管理
        
    - Logger
        
    - Exception Filter
        
5. 音频要求：
    
    - opus/webm
        
    - PCM转换
        
    - 流式播放
        
    - 音频缓冲队列
        
6. Docker要求：
    
    - docker-compose
        
    - GPU支持
        
    - Whisper服务
        
    - Redis（会话缓存）
        
7. README 中包含：
    
    - Whisper部署
        
    - GPU要求
        
    - WebRTC说明
        
    - WebSocket协议说明
        
    - 本地开发方式
        
    - Docker部署方式
        
8. 代码要求：
    
    - 生产级
        
    - 模块化
        
    - 可扩展
        
    - TypeScript 严格模式
        
9. 输出完整可运行项目。
    
10. 不允许伪代码。
    
11. 不允许只给代码片段。