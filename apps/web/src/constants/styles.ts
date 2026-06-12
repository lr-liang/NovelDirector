export interface StyleOption {
  value: string
  label: string
  group: string
}

export const TTS_STYLES: StyleOption[] = [
  // 基础情绪
  { value: '用开心愉悦的语气说', label: '开心', group: '基础情绪' },
  { value: '用悲伤低沉的语气说', label: '悲伤', group: '基础情绪' },
  { value: '用愤怒激动的语气说', label: '愤怒', group: '基础情绪' },
  { value: '用平静沉稳的语气说', label: '平静', group: '基础情绪' },
  { value: '用兴奋高昂的语气说', label: '兴奋', group: '基础情绪' },
  { value: '用委屈低落的语气说', label: '委屈', group: '基础情绪' },
  // 复合情绪
  { value: '用怅然若失的语气说', label: '怅然', group: '复合情绪' },
  { value: '用欣慰温和的语气说', label: '欣慰', group: '复合情绪' },
  { value: '用无奈叹息的语气说', label: '无奈', group: '复合情绪' },
  { value: '用释然轻松的语气说', label: '释然', group: '复合情绪' },
  { value: '用动情深情的语气说', label: '动情', group: '复合情绪' },
  // 整体语调
  { value: '用温柔轻声的语调说', label: '温柔', group: '整体语调' },
  { value: '用高冷淡漠的语调说', label: '高冷', group: '整体语调' },
  { value: '用活泼跳跃的语调说', label: '活泼', group: '整体语调' },
  { value: '用严肃正式的语调说', label: '严肃', group: '整体语调' },
  { value: '用慵懒放松的语调说', label: '慵懒', group: '整体语调' },
  { value: '用俏皮可爱的语调说', label: '俏皮', group: '整体语调' },
  { value: '用深沉低哑的语调说', label: '深沉', group: '整体语调' },
  // 音色定位
  { value: '用磁性低沉的声音说', label: '磁性', group: '音色风格' },
  { value: '用醇厚饱满的声音说', label: '醇厚', group: '音色风格' },
  { value: '用清亮明快的声音说', label: '清亮', group: '音色风格' },
  { value: '用空灵悠远的声音说', label: '空灵', group: '音色风格' },
  { value: '用甜美撒娇的声音说', label: '甜美', group: '音色风格' },
  { value: '用沙哑低沉的声音说', label: '沙哑', group: '音色风格' },
  // 人设腔调
  { value: '用夹子音的腔调说', label: '夹子音', group: '人设腔调' },
  { value: '用御姐音的腔调说', label: '御姐音', group: '人设腔调' },
  { value: '用正太音的腔调说', label: '正太音', group: '人设腔调' },
  { value: '用大叔音的腔调说', label: '大叔音', group: '人设腔调' },
  // 方言
  { value: '用东北话说', label: '东北话', group: '方言' },
  { value: '用四川话说', label: '四川话', group: '方言' },
  { value: '用河南话说', label: '河南话', group: '方言' },
  { value: '用粤语说', label: '粤语', group: '方言' },
]
