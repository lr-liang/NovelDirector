export interface VoiceOption {
  value: string
  label: string
  group: string
}

export const MIMO_VOICES: VoiceOption[] = [
  { value: 'mimo_default', label: 'MiMo-默认（冰糖）', group: '中文' },
  { value: '冰糖', label: '冰糖（中文 女）', group: '中文' },
  { value: '茉莉', label: '茉莉（中文 女）', group: '中文' },
  { value: '苏打', label: '苏打（中文 男）', group: '中文' },
  { value: '白桦', label: '白桦（中文 男）', group: '中文' },
  { value: 'Mia', label: 'Mia（英文 女）', group: '英文' },
  { value: 'Chloe', label: 'Chloe（英文 女）', group: '英文' },
  { value: 'Milo', label: 'Milo（英文 男）', group: '英文' },
  { value: 'Dean', label: 'Dean（英文 男）', group: '英文' },
]

export const MSEDGE_VOICES: VoiceOption[] = [
  { value: 'zh-CN-XiaoxiaoNeural', label: '晓晓（女）', group: '中文' },
  { value: 'zh-CN-YunxiNeural', label: '云希（男）', group: '中文' },
  { value: 'zh-CN-YunjianNeural', label: '云健（男）', group: '中文' },
  { value: 'zh-CN-XiaoyiNeural', label: '晓依（女）', group: '中文' },
]

// voice value → 可读名称（用于历史记录等场景）
const VOICE_LABEL_MAP: Record<string, string> = {}
MIMO_VOICES.forEach(v => { VOICE_LABEL_MAP[v.value] = v.label })
MSEDGE_VOICES.forEach(v => { VOICE_LABEL_MAP[v.value] = v.label })

export function getVoiceLabel(value: string): string {
  return VOICE_LABEL_MAP[value] || value
}
