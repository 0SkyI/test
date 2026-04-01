import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateRoomDto } from './dto/create-room.dto.js';
import { UpdateRoomDto } from './dto/update-room.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class RoomService {
  constructor(private PrismaService: PrismaService) {}

  type
  private async checkRoomExists(id: number) {
    const room = await this.PrismaService.room.findUnique({
      where: { id },
    });
    if (!room) {
      throw new BadRequestException('Комната не найдена');
    }
  }

  async create(createRoomDto: CreateRoomDto) {
    if (createRoomDto.capacity < 1) {
      throw new BadRequestException('Вместимость комнаты должна быть больше 0');
    }
    return await this.PrismaService.room.create({
      data: createRoomDto,
    })
  }
  findAll() {
    return this.PrismaService.room.findMany();
  }

  async findOne(id: number) {
    await this.checkRoomExists(id);
    return this.PrismaService.room.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateRoomDto: UpdateRoomDto) {
    await this.checkRoomExists(id);
    return this.PrismaService.room.update({
      where: { id },
      data: updateRoomDto,
    });
  }

  async remove(id: number) {
    await this.checkRoomExists(id);
    return this.PrismaService.room.delete({
      where: { id },
    });
  }
}
