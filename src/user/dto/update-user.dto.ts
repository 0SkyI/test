import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    @ApiPropertyOptional({
        description: "Имя пользователя",
    })
    name?: string;
    @ApiPropertyOptional({
        description: "Email пользователя",
    })
    email?: string;
    @ApiPropertyOptional({
        description: "Отдел пользователя",
    })
    department?: string;
    @ApiPropertyOptional({
        description: "Статус пользователя",
    })
    isActive?: boolean;
}
