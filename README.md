# AI 配音

AI 文案生成 + 语音合成平台。用户输入主题，AI 自动生成文案并转换为语音。支持多种 TTS 引擎和 AI 模型。

## 技术栈

| 层面 | 技术 |
|------|------|
| 包管理 | pnpm (monorepo workspace) |
| 后端 | Node.js + TypeScript + NestJS (Fastify) + Prisma + SQLite |
| 前端 | Vue3 + Vite + TypeScript + Pinia + Element Plus + Vue Router |
| AI | 任意 OpenAI 兼容 LLM（DeepSeek / MiMo / OpenAI 等） |
| TTS | msedge-tts / MiMo-V2.5-TTS（可切换） |
| 容器化 | Docker + docker-compose |

## 端口与访问地址

| 环境 | 服务 | 端口 | 访问地址 |
|------|------|------|----------|
| 开发模式 | 前端（Vite） | 8999 | http://localhost:8999 |
| 开发模式 | 后端（NestJS） | 9000 | http://localhost:9000 |
| Docker | 前端（Nginx） | 8080 | http://localhost:8080 |
| Docker | 后端（NestJS） | 9000 | http://localhost:9000 |

- 开发模式下，前端页面访问 **http://localhost:8999**，Vite 会自动将 `/api` 请求代理到后端 9000 端口
- 端口可通过 `.env` 中的 `SERVER_PORT`（后端）和 `WEB_PORT`（前端）配置
- 后端 API 不直接提供页面，仅作为接口服务

## 功能

- **AI 文案生成**：输入主题，自动生成多风格文案（演讲稿、小说、视频解说、情感文案、新闻播报）
- **手动输入模式**：直接输入文本转语音
- **多 TTS 引擎**：msedge-tts（免费）/ MiMo-V2.5-TTS（高质量）
- **多 AI 模型**：兼容所有 OpenAI 接口的 LLM，配置即切换
- **自定义播放器**：播放/暂停、进度条拖拽、时间显示
- **历史记录**：自动保存生成记录，支持查看和删除
- **Markdown 渲染**：AI 生成的文案支持 Markdown 格式展示
- **一键下载 MP3**

## 安装

```bash
pnpm install
```

## 配置

```bash
cp .env.example .env
```

编辑 `.env` 填入 API Key：

| 变量 | 说明 | 默认值 |
|------|------|--------|
| SERVER_PORT | 后端端口 | 9000 |
| WEB_PORT | 前端端口 | 8999 |
| AI_API_KEY | AI API Key（兼容所有 OpenAI 接口的 LLM） | - |
| AI_BASE_URL | AI 接口地址 | https://api.deepseek.com/v1 |
| AI_MODEL | AI 模型名 | deepseek-chat |
| TTS_PROVIDER | TTS 引擎（msedge-tts / mimo） | msedge-tts |
| TTS_API_KEY | TTS API Key | - |
| TTS_API_URL | TTS 接口地址 | https://api.xiaomimimo.com/v1/chat/completions |
| TTS_MODEL | TTS 模型名 | mimo-v2.5-tts |
| TTS_VOICE_DESIGN_MODEL | TTS 语音设计模型名 | mimo-v2.5-tts-voicedesign |
| DATABASE_URL | SQLite 数据库路径 | file:./dev.db |

> **切换 AI 模型**：只需修改 `AI_API_KEY`、`AI_BASE_URL`、`AI_MODEL` 三个值，无需改代码。支持 DeepSeek、MiMo、OpenAI、OpenRouter、通义千问、Kimi 等所有兼容 OpenAI 接口的 LLM。

## 启动

```bash
pnpm install   # 安装依赖，自动生成 Prisma Client 并初始化数据库
pnpm dev       # 启动前后端
```

开发模式访问 http://localhost:8999（Vite 热更新，API 代理到后端 9000）。

## Docker 部署

```bash
docker-compose up -d
```

访问 http://localhost:8080。

## 项目结构

```
apps/
  server/                   # 后端 NestJS 服务
    src/
      modules/
        ai/                 # AI 文案生成模块
        tts/                # TTS 语音合成模块
        history/            # 历史记录模块
        database/           # Prisma 数据库模块
      providers/
        ai/                 # AI Provider（通用 OpenAI 兼容）
        tts/                # TTS Provider（msedge-tts/MiMo）
      config/               # 配置
    prisma/                 # Prisma schema 和迁移
  web/                      # 前端 Vue3 应用
    src/
      components/           # UI 组件
      views/                # 页面视图
      stores/               # Pinia 状态管理
      api/                  # API 调用封装
      router/               # Vue Router
```
