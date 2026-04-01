import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

const MAX_BOOKING_DURATION_HOURS = 4;
const WORKING_HOURS_START = 6;
const WORKING_HOURS_END = 22;

export { MAX_BOOKING_DURATION_HOURS, WORKING_HOURS_START, WORKING_HOURS_END };

@Injectable()
export class BookingService {
  constructor(private readonly PrismaService: PrismaService) {}

  private async checkBookingExists(id: number) {
    const booking = await this.PrismaService.booking.findUnique({
      where: { id },
    });
    if (!booking) {
      throw new BadRequestException('Бронирование не найдено');
    }
  }

  private isOutsideWorkingHours(date: Date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const milliseconds = date.getMilliseconds();

    if (hours < WORKING_HOURS_START || hours > WORKING_HOURS_END) return true;
    else if (hours === WORKING_HOURS_END && (minutes > 0 || seconds > 0 || milliseconds > 0)) return true;
    return false;
  }

  async create(createBookingDto: CreateBookingDto) {
    const startTime = new Date(createBookingDto.startTime);
    const endTime = new Date(createBookingDto.endTime);

    if (isNaN(startTime.getTime()) || isNaN(endTime.getTime())) {
      throw new BadRequestException('Некорректный формат даты');
    }

    if (startTime >= endTime) {
      throw new BadRequestException('Время начала должно быть раньше времени окончания');
    }

    if (startTime < new Date()) {
      throw new BadRequestException('Время начала не может быть в прошлом');
    }

    const startTimeInSeconds = startTime.getHours() * 3600 + startTime.getMinutes() * 60 + startTime.getSeconds() + startTime.getMilliseconds() / 1000;
    const endTimeInSeconds = endTime.getHours() * 3600 + endTime.getMinutes() * 60 + endTime.getSeconds() + endTime.getMilliseconds() / 1000;

    if ((endTimeInSeconds - startTimeInSeconds) > (MAX_BOOKING_DURATION_HOURS * 3600)) {
      throw new BadRequestException(`Максимальная продолжительность бронирования в часах - ${MAX_BOOKING_DURATION_HOURS}`);
    }

    if (this.isOutsideWorkingHours(startTime) || this.isOutsideWorkingHours(endTime)) {
      throw new BadRequestException(`Время бронирования должно быть с ${WORKING_HOURS_START}:00 до ${WORKING_HOURS_END}:00`);
    }

    const overlappingBooking = await this.PrismaService.booking.findFirst({
      where: {
        roomId: createBookingDto.roomId,
        status: "ACTIVE",
        OR: [
          { endTime: { gte: createBookingDto.startTime, lte: createBookingDto.endTime } },
          { startTime: { gte: createBookingDto.startTime, lte: createBookingDto.endTime } },
          { startTime: { lte: createBookingDto.startTime },
            endTime: { gte: createBookingDto.endTime } },
        ],
      },
    });

    if (overlappingBooking) {
      throw new BadRequestException('Комната уже занята в это время');
    }

    return this.PrismaService.booking.create({
      data: createBookingDto
    });
  }

  findAll() {
    return this.PrismaService.booking.findMany();
  }

  findOne(id: number) {
    this.checkBookingExists(id);
    return this.PrismaService.booking.findUnique({
      where: { id },
    });
  }

  update(id: number, updateBookingDto: UpdateBookingDto) {
    this.checkBookingExists(id);
    return this.PrismaService.booking.update({
      where: { id },
      data: updateBookingDto,
    });
  }

  async CancelBooking(id: number) {
    this.checkBookingExists(id);
    return this.PrismaService.booking.update({
      where: { id },
      data: { status: "CANCELLED" },
    });
  }

  async remove(id: number) {
    this.checkBookingExists(id);
    const thereActiveBooking = await this.PrismaService.booking.findFirst({
      where: {
        roomId: id,
        status: "ACTIVE",
      },
    });

    if (thereActiveBooking === null) {
      throw new BadRequestException('Невозможно удалить комнату, которая имеет активные бронирования');
    }

    return this.PrismaService.booking.delete({
      where: { id },
    });
  }
}
