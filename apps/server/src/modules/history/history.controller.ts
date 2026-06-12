import { Controller, Get, Delete, Param, ParseIntPipe } from '@nestjs/common'
import { HistoryService } from './history.service.js'
import { PrismaService } from '../database/prisma.service.js'

const prisma = new PrismaService()
const historyService = new HistoryService(prisma)

@Controller('api/history')
export class HistoryController {
  @Get()
  findAll() {
    return historyService.findAll()
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return historyService.delete(id)
  }
}
