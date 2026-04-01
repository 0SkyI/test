import { PartialType } from '@nestjs/mapped-types';
import { CreateRoomDto } from './create-room.dto.js';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateRoomDto extends PartialType(CreateRoomDto) {
    @ApiPropertyOptional({
        description: "Название комнаты",
    })
    name?: string;
    @ApiPropertyOptional({
        description: "Этаж комнаты",
    })
    floor?: number;
    @ApiPropertyOptional({
        description: "Вместимость комнаты",
    })
    capacity?: number;
    @ApiPropertyOptional({
        description: "Наличие проектора в комнате",
    })
    hasProjector?: boolean;
    @ApiPropertyOptional({
        description: "Наличие доски в комнате",
    })
    hasBoard?: boolean;
    @ApiPropertyOptional({
        description: "Описание комнаты",
    })
    description?: string;
    @ApiPropertyOptional({
        description: "Доступна ли комната",
    })
    isActive?: boolean;
}
