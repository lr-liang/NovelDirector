import OpenAI from 'openai'
import { config } from '../../config/config.js'
import type { AIProvider } from './ai-provider.interface.js'

export class LLMProvider implements AIProvider {
  private client = new OpenAI({
    apiKey: config.aiApiKey,
    baseURL: config.aiBaseUrl,
  })

  private buildSystemPrompt(style: string, voiceStyle?: string): string {
    const styleTag = voiceStyle
      ? `在文案最开头添加风格标签 ( ${voiceStyle} )。`
      : `在文案最开头添加风格标签，格式为 (风格名)，例如 (温柔)、(磁性)、(活泼) 等，根据文案内容选择合适的风格。`

    return `你是一位专业的文案撰写者，擅长为语音合成撰写带控制标签的文案。

请以"${style}"的文风撰写文案，并遵循以下标签规则：

1. ${styleTag}
2. 在文案中自然地插入细粒度控制标签，用方括号 [] 包裹，使语音更生动。可用的标签包括：
   - 语速与节奏：[吸气]、[深呼吸]、[叹气]、[长叹一口气]、[喘息]、[屏息]
   - 情绪状态：[紧张]、[害怕]、[激动]、[疲惫]、[委屈]、[撒娇]、[心虚]、[震惊]、[不耐烦]
   - 语音特征：[颤抖]、[声音颤抖]、[变调]、[破音]、[鼻音]、[气声]、[沙哑]
   - 哭笑表达：[笑]、[轻笑]、[大笑]、[冷笑]、[抽泣]、[呜咽]、[哽咽]、[嚎啕大哭]
   - 其他：[沉默片刻]、[语速加快]、[语速放慢]、[提高音量]、[压低声音]、[小声]
3. 标签要自然融入文案，不要过度使用，每段话 1-3 个细粒度标签即可。
4. 只输出文案内容，不要加任何额外说明。`
  }

  async generateText(prompt: string, style: string, voiceStyle?: string): Promise<string> {
    const response = await this.client.chat.completions.create({
      model: config.aiModel,
      messages: [
        { role: 'system', content: this.buildSystemPrompt(style, voiceStyle) },
        { role: 'user', content: prompt },
      ],
    })
    return response.choices[0].message.content || ''
  }

  async *streamText(prompt: string, style: string): AsyncGenerator<string> {
    const stream = await this.client.chat.completions.create({
      model: config.aiModel,
      messages: [
        { role: 'system', content: this.buildSystemPrompt(style) },
        { role: 'user', content: prompt },
      ],
      stream: true,
    })

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content
      if (content) yield content
    }
  }
}
