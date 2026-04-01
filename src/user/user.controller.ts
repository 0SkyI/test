import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { ApiBadRequestResponse, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiResponse({ status: 201, description: 'Пользователь успешно создан.', type: CreateUserDto })
  @ApiOperation({ summary: 'Создать нового пользователя' })
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @ApiResponse({ status: 200, description: 'Успешно получены все пользователи.', type: [CreateUserDto] })
  @ApiOperation({ summary: 'Получить всех пользователей' })
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @ApiResponse({ status: 200, description: 'Успешно получен пользователь.', type: CreateUserDto })
  @ApiBadRequestResponse({ description: 'Пользователь не найден.' })
  @ApiParam({ name: 'id', description: 'ID пользователя', type: 'number' })
  @ApiOperation({ summary: 'Получить пользователя по ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @ApiResponse({ status: 200, description: 'Пользователь успешно обновлен.', type: UpdateUserDto })
  @ApiBadRequestResponse({ description: 'Пользователь не найден.' })
  @ApiParam({ name: 'id', description: 'ID пользователя', type: 'number' })
  @ApiOperation({ summary: 'Обновить пользователя по ID' })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @ApiResponse({ status: 200, description: 'Статус пользователя успешно изменен.' })
  @ApiBadRequestResponse({ description: 'Пользователь не найден.' })
  @ApiParam({ name: 'id', description: 'ID пользователя', type: 'number' })
  @ApiOperation({ summary: 'Изменить статус пользователя' })
  @Patch(':id/status')
  changeStatus(@Param('id') id: string) {
    return this.userService.ChangeUserStatus(+id);
  }

  @ApiResponse({ status: 200, description: 'Пользователь успешно удален.' })
  @ApiBadRequestResponse({ description: 'Пользователь не найден.' })
  @ApiParam({ name: 'id', description: 'ID пользователя', type: 'number' })
  @ApiOperation({ summary: 'Удалить пользователя по ID' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
