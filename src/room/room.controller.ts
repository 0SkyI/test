import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RoomService } from './room.service.js';
import { CreateRoomDto } from './dto/create-room.dto.js';
import { UpdateRoomDto } from './dto/update-room.dto.js';
import { ApiBadRequestResponse, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('room')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @ApiResponse({ status: 201, description: 'Комната успешно создана.', type: CreateRoomDto })
  @ApiOperation({ summary: 'Создать новую комнату' })
  @Post()
  create(@Body() createRoomDto: CreateRoomDto) {
    return this.roomService.create(createRoomDto);
  }

  @ApiResponse({ status: 200, description: 'Успешно получены все комнаты.', type: [CreateRoomDto] })
  @ApiOperation({ summary: 'Получить все комнаты' })
  @Get()
  findAll() {
    return this.roomService.findAll();
  }

  @ApiResponse({ status: 200, description: 'Успешно получена комната.', type: CreateRoomDto })
  @ApiBadRequestResponse({ description: 'Комната не найдена.' })
  @ApiParam({ name: 'id', description: 'ID комнаты', type: 'number' })
  @ApiOperation({ summary: 'Получить комнату по ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roomService.findOne(+id);
  }
  
  @ApiResponse({ status: 200, description: 'Комната успешно обновлена.', type: UpdateRoomDto })
  @ApiBadRequestResponse({ description: 'Комната не найдена.' })
  @ApiParam({ name: 'id', description: 'ID комнаты', type: 'number' })
  @ApiOperation({ summary: 'Обновить комнату по ID' })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRoomDto: UpdateRoomDto) {
    return this.roomService.update(+id, updateRoomDto);
  }

  @ApiResponse({ status: 200, description: 'Комната успешно удалена.' })
  @ApiBadRequestResponse({ description: 'Комната не найдена.'})
  @ApiParam({ name: 'id', description: 'ID комнаты', type: 'number' })
  @ApiOperation({ summary: 'Удалить комнату по ID' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.roomService.remove(+id);
  }
}
