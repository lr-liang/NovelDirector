# 第二阶段执行计划：AI 文案生成 + TTS 平台

## 目标

开发一个 AI 文案生成 + AI 配音平台，用户输入主题后系统自动生成文案并转换为语音。

---

## 技术栈

| 层面 | 技术 |
|------|------|
| 包管理 | pnpm (monorepo workspace) |
| 后端 | Node.js + TypeScript + NestJS + OpenAI SDK |
| 前端 | Vue3 + Vite + TypeScript + Element Plus |
| 数据库 | SQLite + Prisma ORM |
| 容器化 | Docker + docker-compose |

---

## 执行步骤

### 第1步：架构升级（Fastify → NestJS）

1. 重构 `apps/server` 为 NestJS 项目
   ```bash
   nest new apps/server --package-manager pnpm
   ```

2. 创建 NestJS 目录结构
   ```
   apps/server/
     src/
       modules/
         ai/
           ai.module.ts
           ai.controller.ts
           ai.service.ts
         tts/
           tts.module.ts
           tts.controller.ts
           tts.service.ts
         database/
           database.module.ts
       providers/
         ai/
           ai-provider.interface.ts
           deepseek.provider.ts
           openrouter.provider.ts
         tts/
           tts-provider.interface.ts
           mimo-tts.provider.ts
           msedge-tts.provider.ts
       config/
         config.module.ts
         config.service.ts
       filters/
         http-exception.filter.ts
       interceptors/
         logging.interceptor.ts
       main.ts
     prisma/
       schema.prisma
     package.json
     tsconfig.json
   ```

---

### 第2步：AI Provider 抽象层

1. 定义 AI Provider 接口（ai-provider.interface.ts）
   ```typescript
   interface AIProvider {
     generateText(prompt: string, style: string): Promise<string>;
     streamText(prompt: string, style: string): AsyncGenerator<string>;
   }
   ```

2. 实现 DeepSeek Provider
   - 使用 OpenAI SDK
   - 配置 API Key 和 Base URL
   - 支持流式返回

3. 实现 OpenRouter Provider
   - 同样使用 OpenAI SDK
   - 支持多种模型切换

4. 创建 AI Service
   - 根据配置选择 Provider
   - 封装文案生成逻辑
   - 支持文风：演讲稿、小说、视频解说、情感文案、新闻播报

---

### 第3步：TTS Provider 抽象层

1. 定义 TTS Provider 接口（tts-provider.interface.ts）
   ```typescript
   interface TTSProvider {
     synthesize(text: string, voice: string): Promise<Buffer>;
   }
   ```

2. 实现 MiMo-TTS Provider
   - 调用 MiMo API
   - 支持多种语音角色

3. 实现 msedge-tts Provider（备用）
   - 复用第一阶段代码（msedge-tts）

4. 创建 TTS Service
   - 根据配置选择 Provider
   - 管理临时文件

---

### 第4步：数据库集成

1. 配置 Prisma（schema.prisma）
   ```prisma
   model History {
     id        Int      @id @default(autoincrement())
     topic     String
     style     String
     voice     String
     content   String
     audioUrl  String?
     createdAt DateTime @default(now())
   }
   ```

2. 实现 Database Module
   - PrismaService
   - 提供 CRUD 操作

3. 集成到 AI Module
   - 生成文案后自动保存记录
   - 查询历史记录

---

### 第5步：前端升级

1. 安装 Element Plus
   ```bash
   pnpm add element-plus
   ```

2. 创建新组件
   ```
   apps/web/src/
     components/
       TopicInput.vue       # 主题输入
       StyleSelector.vue    # 文风选择
       VoiceSelector.vue    # 语音选择
       ContentDisplay.vue   # 文案展示（Markdown）
       AudioPlayer.vue      # 音频播放器
       HistoryList.vue      # 历史记录列表
     views/
       Home.vue             # 主页
       History.vue          # 历史记录页
     stores/
       ai.ts                # AI store
       history.ts           # 历史记录 store
     api/
       ai.ts                # AI API
       tts.ts               # TTS API
   ```

3. 实现路由（Vue Router）
   - `/` → Home
   - `/history` → History

4. 实现 Markdown 渲染
   - 安装 markdown-it 或 marked
   - 文案展示支持 Markdown 格式

---

### 第6步：Docker 配置

1. 创建 Dockerfile（apps/server）
   ```dockerfile
   FROM node:20-alpine
   WORKDIR /app
   COPY package.json pnpm-lock.yaml ./
   RUN pnpm install --prod
   COPY dist ./dist
   CMD ["node", "dist/main.js"]
   ```

2. 创建 docker-compose.yml
   ```yaml
   services:
     server:
       build: ./apps/server
       ports:
         - "3000:3000"
       env_file: .env
     web:
       build: ./apps/web
       ports:
         - "8080:80"
       depends_on:
         - server
   ```

3. 创建 docker-compose.dev.yml（开发环境）

---

### 第7步：环境变量配置

1. 创建 `.env.example`
   ```
   # Server
   PORT=3000
   
   # AI Provider
   AI_PROVIDER=deepseek
   DEEPSEEK_API_KEY=your_key
   DEEPSEEK_BASE_URL=https://api.deepseek.com
   
   # TTS Provider
   TTS_PROVIDER=mimo
   MIMO_API_KEY=your_key
   MIMO_API_URL=your_url
   
   # Database
   DATABASE_URL=file:./dev.db
   ```

---

### 第8步：文档更新

1. 更新 README.md
   - DeepSeek 配置说明
   - OpenRouter 配置说明
   - MiMo API 配置说明
   - Docker 部署方式
   - 开发环境启动

---

## 验证清单

- [x] NestJS 服务正常启动
- [x] AI Provider 可切换（DeepSeek/OpenRouter）
- [x] TTS Provider 可切换（MiMo/msedge-tts）
- [x] 输入主题生成文案
- [x] 文案自动转语音
- [x] 历史记录保存正常
- [x] 历史记录页面展示正常
- [x] Markdown 渲染正常
- [x] Docker 构建成功
- [x] docker-compose 启动正常
