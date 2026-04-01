import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UserService {
  constructor(private readonly PrismaService: PrismaService) {}

  private async checkUserExists(id: number) {
    const user = await this.PrismaService.user.findUnique({
      where: { id },
    });
    if (!user) {
      throw new BadRequestException('Пользователь не найден');
    }
  }

  async create(createUserDto: CreateUserDto) {
    return await this.PrismaService.user.create({
      data: createUserDto,
    });
  }

  findAll() {
    return this.PrismaService.user.findMany();
  }

  async findOne(id: number) {
    await this.checkUserExists(id);
    return this.PrismaService.user.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.checkUserExists(id);
    return this.PrismaService.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  async ChangeUserStatus(id: number) {
    const user = await this.PrismaService.user.findUnique({
      where: { id },
    });
    if (!user) {
      throw new BadRequestException('Пользователь не найден');
    }
    return this.PrismaService.user.update({
      where: { id },
      data: { isActive: !user.isActive },
    });
  }

  async remove(id: number) {
    await this.checkUserExists(id);
    return this.PrismaService.user.delete({
      where: { id },
    });
  }
}
