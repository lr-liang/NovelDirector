import { Module } from '@nestjs/common'
import { TtsModule } from './modules/tts/tts.module.js'
import { AiModule } from './modules/ai/ai.module.js'
import { DatabaseModule } from './modules/database/database.module.js'
import { HistoryModule } from './modules/history/history.module.js'
import { ConfigModule } from './modules/config/config.module.js'

@Module({
  imports: [TtsModule, AiModule, DatabaseModule, HistoryModule, ConfigModule],
})
export class AppModule {}
