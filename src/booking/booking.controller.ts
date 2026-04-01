import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BookingService } from './booking.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';
import { ApiBadRequestResponse, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { MAX_BOOKING_DURATION_HOURS, WORKING_HOURS_START, WORKING_HOURS_END } from './booking.service.js';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @ApiResponse({ status: 201, description: 'Бронирование успешно создано.', type: CreateBookingDto })
  @ApiOperation({ 
    summary: 'Создать новое бронирование', 
    description: `Создает новое бронирование для указанной комнаты, указанные времена начала и конца не должны пересекаться с уже существующими бронями. Начало рабочего времени: ${WORKING_HOURS_START}:00, Окончание рабочего времени: ${WORKING_HOURS_END}:00. Максимальная продолжительность бронирования в часах: ${MAX_BOOKING_DURATION_HOURS}.` })
  @Post()
  create(@Body() createBookingDto: CreateBookingDto) {
    return this.bookingService.create(createBookingDto);
  }

  @ApiResponse({ status: 200, description: 'Успешно получены все бронирования.', type: [CreateBookingDto] })
  @ApiOperation({ summary: 'Получить все бронирования' })
  @Get()
  findAll() {
    return this.bookingService.findAll();
  }

  @ApiResponse({ status: 200, description: 'Успешно получено бронирование.', type: CreateBookingDto })
  @ApiBadRequestResponse({ description: 'Бронирование не найдено.' })
  @ApiParam({ name: 'id', description: 'ID бронирования', type: 'number' })
  @ApiOperation({ summary: 'Получить бронирование по ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookingService.findOne(+id);
  }

  @ApiResponse({ status: 200, description: 'Бронирование успешно обновлено.', type: UpdateBookingDto })
  @ApiBadRequestResponse({ description: 'Бронирование не найдено.' })
  @ApiParam({ name: 'id', description: 'ID бронирования', type: 'number' })
  @ApiOperation({ summary: 'Обновить бронирование по ID' })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBookingDto: UpdateBookingDto) {
    return this.bookingService.update(+id, updateBookingDto);
  }

  @ApiResponse({ status: 200, description: 'Бронирование успешно отменено.' })
  @ApiBadRequestResponse({ description: 'Бронирование не найдено.' })
  @ApiParam({ name: 'id', description: 'ID бронирования', type: 'number' })
  @ApiOperation({ summary: 'Отменить бронирование по ID' })
  @Patch(':id/cancel')
  cancelBooking(@Param('id') id: string) {
    return this.bookingService.CancelBooking(+id);
  }

  @ApiResponse({ status: 200, description: 'Бронирование успешно удалено.' })
  @ApiBadRequestResponse({ description: 'Бронирование не найдено.' })
  @ApiParam({ name: 'id', description: 'ID бронирования', type: 'number' })
  @ApiOperation({ summary: 'Удалить бронирование по ID' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.bookingService.remove(+id);
  }
}
