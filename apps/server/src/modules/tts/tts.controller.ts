import { Controller, Post, Body, Res, HttpStatus } from '@nestjs/common'
import type { FastifyReply } from 'fastify'
import { TtsService } from './tts.service.js'

const ttsService = new TtsService()

@Controller('api/tts')
export class TtsController {
  @Post()
  async generate(
    @Body() body: { text?: string; voice?: string; style?: string; voiceDescription?: string },
    @Res() reply: FastifyReply,
  ) {
    if (!body.text?.trim()) {
      return reply.status(HttpStatus.BAD_REQUEST).send({ error: '文本不能为空' })
    }

    try {
      const result = await ttsService.synthesize(body.text.trim(), body.voice, body.style, body.voiceDescription)
      return reply
        .status(HttpStatus.OK)
        .header('Content-Type', result.contentType)
        .header('Content-Length', result.buffer.length)
        .header('Content-Disposition', `inline; filename="speech.${result.extension}"`)
        .send(result.buffer)
    } catch (err) {
      console.error('TTS Error:', err)
      return reply.status(HttpStatus.INTERNAL_SERVER_ERROR).send({ error: '语音生成失败' })
    }
  }
}
