import { config } from '../../config/config.js'

export interface SystemPromptProvider {
  build(style: string, voiceStyle?: string): string
}

/**
 * msedge-tts 系统提示词
 * msedge-tts 是纯文本转语音，不支持任何语音控制标签，只需生成自然流畅的文案
 */
class MsEdgeSystemPromptProvider implements SystemPromptProvider {
  build(style: string): string {
    return `你是一位专业的文案撰写者。

请以"${style}"的文风撰写文案。

要求：
1. 文案要自然流畅，适合朗读。
2. 只输出文案内容，不要加任何额外说明。`
  }
}

/**
 * MiMo TTS 系统提示词
 * MiMo 支持：(风格) 音频标签 + [叹气]、[笑] 等细粒度控制标签
 * 文档：https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/multimodal-understanding/speech-synthesis-v2.5
 */
class MiMoSystemPromptProvider implements SystemPromptProvider {
  build(style: string, voiceStyle?: string): string {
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
}

const providers: Record<string, SystemPromptProvider> = {
  'msedge-tts': new MsEdgeSystemPromptProvider(),
  'mimo': new MiMoSystemPromptProvider(),
}

/**
 * 根据当前 TTS 提供者返回对应的系统提示词提供者
 * 未知的 TTS 提供者回退到 msedge-tts（纯文本，无标签）
 */
export function getSystemPromptProvider(): SystemPromptProvider {
  return providers[config.ttsProvider] || providers['msedge-tts']
}
