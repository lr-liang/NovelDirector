import { readdir, unlink, stat } from 'fs/promises'
import { join } from 'path'
import { tmpdir } from 'os'

const TEMP_DIR = join(tmpdir(), 'ai-audio-tts')
const MAX_AGE_MS = 10 * 60 * 1000 // 10 minutes

export function getTempDir(): string {
  return TEMP_DIR
}

export async function cleanExpiredFiles(): Promise<void> {
  try {
    const files = await readdir(TEMP_DIR)
    const now = Date.now()
    for (const file of files) {
      const filePath = join(TEMP_DIR, file)
      const s = await stat(filePath)
      if (now - s.mtimeMs > MAX_AGE_MS) {
        await unlink(filePath).catch(() => {})
      }
    }
  } catch {}
}
