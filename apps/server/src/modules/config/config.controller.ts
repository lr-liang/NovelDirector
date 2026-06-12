import { Controller, Get } from '@nestjs/common'
import { config } from '../../config/config.js'

@Controller('api/config')
export class ConfigController {
  @Get()
  getConfig() {
    return {
      ttsProvider: config.ttsProvider,
    }
  }
}
