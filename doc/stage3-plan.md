# 第三阶段执行计划：实时语音 AI Agent

## 目标

开发一个类似 ChatGPT Voice 的实时语音 AI Agent，支持连续语音对话、上下文记忆、打断机制。

---

## 技术栈

| 层面 | 技术 |
|------|------|
| 后端 | NestJS + WebSocket + Socket.IO + WebRTC |
| 前端 | Vue3 + Web Audio API + MediaRecorder API |
| AI | Whisper ASR + LLM + MiMo-TTS / msedge-tts |
| 缓存 | Redis（会话管理） |

---

## 执行步骤

### 第1步：WebSocket 基础架构

1. 安装依赖
   ```bash
   pnpm add @nestjs/websockets @nestjs/platform-socket.io socket.io
   ```

2. 创建 WebSocket Gateway
   ```
   apps/server/src/
     gateways/
       voice.gateway.ts    # 语音对话 WebSocket
     modules/
       voice/
         voice.module.ts
         voice.service.ts
         session-manager.ts
         audio-stream-manager.ts
   ```

3. 实现 Voice Gateway
   - `@WebSocketGateway()`
   - 事件：startSession, audioChunk, stopSession, interrupt
   - 连接管理、会话隔离

4. 实现 Session Manager
   - 会话创建/销毁
   - 上下文记忆（对话历史）
   - Redis 缓存集成

---

### 第2步：Whisper ASR 集成

1. 定义 ASR Provider 接口
   ```typescript
   interface ASRProvider {
     transcribe(audio: Buffer): Promise<string>;
     streamTranscribe(audioStream: AsyncIterable<Buffer>): AsyncIterable<string>;
   }
   ```

2. 实现 Whisper Provider
   - 调用 Whisper API 或本地 Whisper
   - 支持流式识别
   - 处理 opus/webm/pcm 格式

3. 音频格式转换
   - 安装 ffmpeg 相关依赖
   - webm → pcm 转换
   - 采样率统一（16kHz）

---

### 第3步：流式处理架构

1. 实现 AudioStreamManager
   ```typescript
   class AudioStreamManager {
     // 接收音频流
     addChunk(sessionId: string, chunk: Buffer): void;
     
     // 流式 ASR
     getTranscriptionStream(sessionId: string): AsyncIterable<string>;
     
     // 流式 LLM
     getLLMStream(text: string, context: Message[]): AsyncIterable<string>;
     
     // 流式 TTS
     getTTSStream(text: string, voice: string): AsyncIterable<Buffer>;
   }
   ```

2. 实现管道式处理
   ```
   音频输入 → ASR → LLM → TTS → 音频输出
   ```
   - 每个环节流式处理
   - 边生成边播报
   - 支持打断

3. 实现打断机制
   - VAD 检测用户开口
   - 停止当前 TTS 输出
   - 清空音频缓冲队列

---

### 第4步：VAD（静音检测）

1. 实现 VAD 服务
   ```typescript
   class VADService {
     // 检测是否有人说话
     detectSpeech(audioChunk: Buffer): boolean;
     
     // 检测语音结束
     detectSilence(audioChunk: Buffer, duration: number): boolean;
   }
   ```

2. 集成到 WebSocket 流
   - 实时检测用户状态
   - 触发 ASR 识别
   - 触发打断逻辑

---

### 第5步：前端音频处理

1. 创建音频相关组件
   ```
   apps/web/src/
     components/
       VoiceChat.vue        # 语音对话主界面
       WaveAnimation.vue    # 音波动画
       SubtitleDisplay.vue  # 实时字幕
       ChatBubble.vue       # 对话气泡
     composables/
       useAudioRecorder.ts  # 录音 composable
       useAudioPlayer.ts    # 播放 composable
       useWebSocket.ts      # WebSocket composable
     utils/
       audioProcessor.ts    # 音频处理工具
   ```

2. 实现 useAudioRecorder
   ```typescript
   function useAudioRecorder() {
     // 使用 MediaRecorder API
     // 返回：start, stop, onAudioData
     // 格式：webm/opus 或 pcm
   }
   ```

3. 实现 useAudioPlayer
   ```typescript
   function useAudioPlayer() {
     // 使用 Web Audio API
     // 流式播放音频块
     // 支持排队播放
     // 支持中断
   }
   ```

4. 实现 useWebSocket
   ```typescript
   function useWebSocket() {
     // Socket.IO 连接
     // 事件监听：transcript, audioChunk, response
     // 发送：audioChunk, interrupt
   }
   ```

---

### 第6步：UI 实现

1. VoiceChat 主界面
   - 开始/停止对话按钮
   - 实时字幕显示
   - 对话历史气泡
   - 音波动画

2. WaveAnimation 组件
   ```vue
   <template>
     <canvas ref="canvas"></canvas>
   </template>
   ```
   - 根据音频音量动态变化
   - 空闲状态、录音状态、播放状态

3. SubtitleDisplay 组件
   - 用户语音识别结果
   - AI 回复文本
   - 实时更新

4. 深色模式样式
   - 类似 ChatGPT Voice 风格
   - 移动端适配

---

### 第7步：会话管理

1. 实现会话持久化
   - 会话 ID 生成
   - 对话历史存储
   - 会话超时清理

2. 实现上下文记忆
   - 保留最近 N 轮对话
   - 支持会话总结（可选）

3. 实现多会话支持
   - 同一用户多个会话
   - 会话切换

---

### 第8步：高级功能

1. 流式 TTS 边生成边播报
   - LLM 输出一段 → 立即 TTS → 立即播放
   - 减少等待时间

2. 情绪语音（可选）
   - 根据 LLM 输出调整语音情绪
   - 快乐、悲伤、兴奋等

3. 多角色声音
   - 用户可选择不同 AI 角色
   - 每个角色不同音色

---

### 第9步：Docker 配置

1. 更新 docker-compose.yml
   ```yaml
   services:
     server:
       build: ./apps/server
       ports:
         - "3000:3000"
         - "3001:3001"  # WebSocket
       environment:
         - REDIS_URL=redis://redis:6379
         - WHISPER_API_URL=http://whisper:9000
       depends_on:
         - redis
         - whisper
     
     redis:
       image: redis:alpine
       ports:
         - "6379:6379"
     
     whisper:
       image: onerahmet/openai-whisper-asr-webservice:latest
       ports:
         - "9000:9000"
       deploy:
         resources:
           reservations:
             devices:
               - capabilities: [gpu]
   ```

2. GPU 支持配置
   - nvidia-docker 支持
   - Whisper GPU 加速

---

### 第10步：文档更新

1. 更新 README.md
   - Whisper 部署说明
   - GPU 要求说明
   - WebSocket 协议文档
   - WebRTC 说明
   - 本地开发方式
   - Docker 部署方式

---

## WebSocket 协议设计

### 客户端 → 服务端

| 事件 | 数据 | 说明 |
|------|------|------|
| startSession | { voice: string } | 开始新会话 |
| audioChunk | Buffer | 音频数据块 |
| interrupt | {} | 打断当前回复 |
| endSession | {} | 结束会话 |

### 服务端 → 客户端

| 事件 | 数据 | 说明 |
|------|------|------|
| sessionStarted | { sessionId: string } | 会话创建成功 |
| transcript | { text: string, isFinal: boolean } | 语音识别结果 |
| responseChunk | { text: string } | LLM 回复文本块 |
| audioChunk | Buffer | TTS 音频数据块 |
| responseComplete | {} | 回复完成 |
| error | { message: string } | 错误信息 |

---

## 验证清单

- [ ] WebSocket 连接正常
- [ ] 浏览器录音正常
- [ ] 音频上传到服务端
- [ ] Whisper 识别准确
- [ ] LLM 回复正常
- [ ] TTS 播报正常
- [ ] 流式处理延迟 < 2秒
- [ ] 打断机制生效
- [ ] 实时字幕显示
- [ ] 音波动画正常
- [ ] 连续对话正常
- [ ] 上下文记忆正常
- [ ] 多会话隔离正常
- [ ] Docker 部署成功
- [ ] GPU 加速生效
