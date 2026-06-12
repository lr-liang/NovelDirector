import { Controller, Post, Body, Sse } from '@nestjs/common'
import { AiService } from './ai.service.js'
import { HistoryService } from '../history/history.service.js'
import { PrismaService } from '../database/prisma.service.js'
import { config } from '../../config/config.js'
import { Observable } from 'rxjs'

const prisma = new PrismaService()
const historyService = new HistoryService(prisma)

@Controller('api/ai')
export class AiController {
  private aiService = new AiService()

  @Post('generate')
  async generate(@Body() body: { prompt: string; style?: string; voiceStyle?: string }) {
    try {
      const style = body.style || '自然流畅'
      const voiceStyle = body.voiceStyle || ''
      const content = await this.aiService.generateText(body.prompt, style, voiceStyle)
      await historyService.create({
        topic: body.prompt,
        style,
        voice: config.edgeTtsVoice,
        content,
      })
      return { content }
    } catch (err: any) {
      console.error('AI Generate Error:', err)
      return { error: err.message || '文案生成失败' }
    }
  }

  @Post('stream')
  @Sse()
  stream(@Body() body: { prompt: string; style?: string }): Observable<MessageEvent> {
    return new Observable((subscriber) => {
      const run = async () => {
        try {
          for await (const chunk of this.aiService.streamText(body.prompt, body.style || '自然流畅')) {
            subscriber.next({ data: chunk } as MessageEvent)
          }
          subscriber.complete()
        } catch (err) {
          subscriber.error(err)
        }
      }
      run()
    })
  }
}
