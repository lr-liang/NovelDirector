# 第一阶段执行计划：Node.js 本地 AI 配音网页

## 目标

开发一个本地运行的 AI 配音网页应用，用户输入文字后自动生成中文 AI 语音并在线播放。

---

## 技术栈

| 层面 | 技术 |
|------|------|
| 包管理 | pnpm (monorepo workspace) |
| 后端 | Node.js + TypeScript + Fastify + msedge-tts |
| 前端 | Vue3 + Vite + TypeScript + Pinia + axios |
| UI | AI SaaS 风格，深色模式，响应式布局 |

> **注**：原计划使用 `edge-tts` 包，因该包已过时（403 WebSocket 错误），替换为 `msedge-tts@^2.0.5`。

---

## 执行步骤

### 第1步：项目初始化

1. 创建 monorepo 结构
   ```
   apps/
     web/        # 前端
     server/     # 后端
   pnpm-workspace.yaml
   package.json
   ```

2. 初始化根目录 `package.json`
   - 设置 `"private": true`
   - 配置 scripts（dev、build）

3. 创建 `pnpm-workspace.yaml`
   ```yaml
   packages:
     - 'apps/*'
   ```

4. 创建 `.env.example`
   ```
   PORT=3000
   EDGE_TTS_VOICE=zh-CN-XiaoxiaoNeural
   ```

---

### 第2步：后端实现（apps/server）

1. 初始化 `package.json`
   - 依赖：fastify, msedge-tts, @fastify/cors, dotenv
   - devDependencies：typescript, tsx, @types/node

2. 配置 TypeScript（tsconfig.json）
   - target: ES2022
   - module: ESNext
   - moduleResolution: bundler

3. 创建目录结构
   ```
   apps/server/
     src/
       routes/
         tts.ts          # TTS API 路由
       services/
         ttsService.ts   # msedge-tts 封装
       utils/
         tempFile.ts     # 临时文件管理
       index.ts          # Fastify 入口
     package.json
     tsconfig.json
   ```

4. 实现 TTS Service（ttsService.ts）
   - 使用 `MsEdgeTTS` 类，调用 `setMetadata()` 设置语音和格式
   - 通过 `toStream()` 生成音频流并写入临时文件
   - 支持语音角色切换
   - 自动清理过期临时文件（10 分钟）

5. 实现 TTS 路由（tts.ts）
   - `POST /api/tts`
   - 参数：text（string）、voice（string，可选）
   - 返回：音频流（audio/mpeg）

6. 实现 Fastify 入口（index.ts）
   - 注册 cors 插件
   - 注册路由
   - 启动服务器

---

### 第3步：前端实现（apps/web）

1. 使用 Vite 初始化 Vue3 项目
   ```bash
   pnpm create vite apps/web --template vue-ts
   ```

2. 安装依赖
   - axios
   - pinia

3. 创建目录结构
   ```
   apps/web/
     src/
       components/
         TextEditor.vue      # 文本输入组件
         VoiceSelector.vue   # 语音角色选择器
         AudioPlayer.vue     # 自定义音频播放器
         DownloadButton.vue  # 下载按钮
       stores/
         tts.ts              # Pinia store
       api/
         tts.ts              # API 封装
       App.vue
       main.ts
     package.json
     vite.config.ts
   ```

4. 实现 Pinia Store（stores/tts.ts）
   - state: loading, audioUrl, error, selectedVoice
   - actions: generateSpeech

5. 实现 API 封装（api/tts.ts）
   - axios 实例，POST /api/tts
   - 返回 blob URL，处理 MIME 类型

6. 实现组件
   - **TextEditor.vue**：多行文本框，字数统计，复制按钮，focus 时 glow 效果
   - **VoiceSelector.vue**：下拉选择语音角色，自定义下拉箭头
   - **AudioPlayer.vue**：自定义播放器 UI（非原生 `<audio controls>`），包含播放/暂停按钮、渐变进度条、时间显示、拖拽定位
   - **DownloadButton.vue**：带 SVG 图标的下载按钮

7. 实现 App.vue
   - 组合所有组件
   - 卡片式布局，深色主题
   - 生成按钮 loading 旋转动画
   - 错误提示 fade-slide 入场动画

---

### 第4步：联调与测试

1. 配置 Vite 代理
   ```typescript
   // vite.config.ts
   server: {
     proxy: {
       '/api': 'http://localhost:3000'
     }
   }
   ```

2. 启动项目
   ```bash
   pnpm dev  # 同时启动前后端
   ```

3. 测试功能
   - 输入中文文本
   - 选择不同语音角色
   - 生成语音并自动播放
   - 自定义播放器控制（播放/暂停、进度拖拽）
   - 下载 MP3 文件
   - 测试错误处理（空文本、网络错误）

---

### 第5步：文档与配置

1. 创建 README.md
   - 项目介绍、技术栈、功能列表
   - 安装与启动说明
   - 项目结构、环境变量说明

2. 创建 `.gitignore`
   - node_modules
   - dist
   - .env
   - temp/

---

## 实现备注

- **msedge-tts 替换 edge-tts**：原 `edge-tts` 包已过时，WebSocket 连接返回 403。替换为 `msedge-tts@^2.0.5`（2026-04 更新），API 改为 `MsEdgeTTS` 类 + `setMetadata()` + `toStream()`。
- **自定义音频播放器**：原计划使用原生 `<audio controls>`，后优化为完全自定义 UI，包含渐变进度条、SVG 图标、hover 显示拖拽手柄。
- **Blob MIME 类型处理**：axios 获取的 blob 可能缺少 `type` 字段，需手动创建带 `audio/mpeg` 类型的 Blob。

---

## 验证清单

- [x] pnpm install 成功
- [x] pnpm dev 启动前后端
- [x] 页面正常显示（深色模式）
- [x] 输入文本，点击生成语音
- [x] 音频自动播放
- [x] 切换语音角色生效
- [x] 下载 MP3 正常
- [x] 字数统计正确
- [x] 复制文本功能正常
- [x] 错误提示正常显示
- [x] 自定义播放器功能正常
