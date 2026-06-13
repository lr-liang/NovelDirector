# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在本仓库中工作时提供指引。

## 项目概述

AI 驱动的文案生成与语音合成平台。用户输入主题，LLM 生成风格化文案（演讲、小说、视频解说、情感文案、新闻播报），文案中嵌入语音控制标签（如 `[叹气]`、`[笑]`、`[语速加快]`），然后 TTS 将文本合成为语音音频。

## 技术栈

- **包管理器**: pnpm monorepo（`apps/*` 工作区包）
- **后端**: NestJS 11（Fastify 适配器）+ Prisma 6 + SQLite + TypeScript
- **前端**: Vue 3 + Vite 6 + Pinia 3 + Element Plus + Vue Router 4 + TypeScript
- **AI/LLM**: OpenAI SDK（兼容 DeepSeek、MiMo、OpenAI、OpenRouter 等）
- **TTS**: msedge-tts（免费，Microsoft Edge 语音）/ MiMo-V2.5-TTS（小米，高质量）
- **部署**: Docker + docker-compose

## 常用命令

```bash
# 安装依赖（在仓库根目录执行，自动生成 Prisma Client 并初始化数据库）
pnpm install

# 同时启动 server 和 web 的开发模式
pnpm dev

# 构建两个应用
pnpm build

# 仅 server（在 apps/server/ 目录下）
pnpm dev              # tsx watch src/main.ts（端口 9000）
pnpm build            # tsc -> dist/
pnpm prisma:generate  # schema 变更后重新生成 Prisma client
pnpm prisma:migrate   # 执行数据库迁移

# 仅 web（在 apps/web/ 目录下）
pnpm dev              # Vite 开发服务器（端口 8999，代理 /api 到 server:9000）
pnpm build            # vue-tsc -b && vite build

# Docker（在仓库根目录执行）
docker-compose up -d  # server 端口 9000，web 端口 8080
```

## 架构

### 三步流水线

```
第一步：输入主题 + 选择写作风格
  → 第二步：LLM 生成带语音控制标签的文案
    → 第三步：TTS 合成音频（播放 + 下载）
```

### 后端（NestJS）

`apps/server/src/modules/` 下有五个模块：

- **ai** — `/api/ai/generate`（POST）和 `/api/ai/stream`（SSE）。通过 OpenAI SDK 调用 `LLMProvider`。系统提示词指导 LLM 在生成的文本中嵌入语音控制标签。结果保存到历史记录。
- **tts** — `/api/tts`（POST）。返回原始音频字节。`TTSProviderFactory` 根据 `TTS_PROVIDER` 环境变量选择提供者（`msedge-tts` 或 `mimo`）。
- **history** — `/api/history`（GET 全部，DELETE 按 id）。SQLite History 表的 CRUD 操作。
- **database** — 全局 Prisma 模块，封装 SQLite。
- **config** — `/api/config`（GET）。返回当前 TTS 提供者名称，前端据此适配 UI。

**提供者抽象模式**（位于 `apps/server/src/providers/`）：

- `ai-provider.interface.ts` — `AIProvider` 接口，含 `generateText()` 和 `streamText()`
- `tts-provider.interface.ts` — `TTSProvider` 接口，含 `synthesize()`
- `tts-provider.factory.ts` — 工厂，返回对应的 TTS 实现
- 两个 TTS 实现：`msedge-tts.provider.ts`（MP3 输出）和 `mimo-tts.provider.ts`（WAV 输出，支持预设语音和语音设计两种模式）

### 前端（Vue 3 SPA）

`apps/web/src/views/` 下有两个视图：**Home**（主流水线页面）和 **History**（记录列表）。

状态管理：两个 Pinia store（`ai` 管理主题/风格/加载状态，`tts` 管理语音/音频 URL/加载状态）。API 调用通过 `apps/web/src/api/` 中的 axios 实例。Vite 将 `/api` 代理到后端。

前端会根据当前 TTS 提供者自适应——使用 MiMo 时显示风格选择器和 MiMo 专属语音；使用 msedge-tts 时显示 msedge-tts 语音选项。

## 环境配置

所有配置位于仓库根目录的 `.env` 文件中（参见 `.env.example` 模板）。服务端通过 `dotenv` 从 `apps/server/src/config/` 的相对路径 `../../.env` 读取。关键变量：

- `AI_API_KEY`、`AI_BASE_URL`、`AI_MODEL` — LLM 配置
- `TTS_PROVIDER` — `msedge-tts` 或 `mimo`
- `TTS_API_KEY`、`TTS_API_URL` — TTS 凭证
- `TTS_MODEL`、`TTS_VOICE_DESIGN_MODEL` — TTS 模型名
- `DATABASE_URL` — Prisma SQLite 连接字符串
- `SERVER_PORT`（默认 9000）、`WEB_PORT`（默认 8999）

## 关键实现细节

- 服务端使用 **Fastify** 适配器（非 Express）——NestJS 配置时需注意
- 服务端 tsconfig 目标为 **ES2022**，使用 **ESNext 模块**，启用装饰器
- 前端 tsconfig 配置了 `@/*` 路径别名，映射到 `src/*`
- TTS 返回格式：msedge-tts 返回 MP3，MiMo 返回 WAV
- 历史记录存储生成的文案和可选的音频 URL；前端通过 blob URL 播放音频
- AI 系统提示词包含写作风格指令和语音控制标签示例
