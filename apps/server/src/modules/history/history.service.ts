import { Injectable } from '@nestjs/common'
import { PrismaService } from '../database/prisma.service.js'

@Injectable()
export class HistoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.history.findMany({ orderBy: { createdAt: 'desc' } })
  }

  async create(data: { topic: string; style: string; voice: string; content: string; audioUrl?: string }) {
    return this.prisma.history.create({ data })
  }

  async delete(id: number) {
    return this.prisma.history.delete({ where: { id } })
  }
}
