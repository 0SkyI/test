import { PartialType } from '@nestjs/mapped-types';
import { CreateBookingDto } from './create-booking.dto.js';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateBookingDto extends PartialType(CreateBookingDto) {
    @ApiPropertyOptional({
        description: "ID пользователя, который создает бронирование",
    })
    userId?: number;
    @ApiPropertyOptional({
       description: "ID комнаты, которую нужно забронировать",
    })
    roomId?: number;
    @ApiPropertyOptional({
       description: "Дата и время начала бронирования",
    })
    startTime?: Date;
    @ApiPropertyOptional({
        description: "Дата и время окончания бронирования",
    })
    endTime?: Date;
    @ApiPropertyOptional({
        description: "Цель бронирования",
    })
    purpose?: string;
    @ApiPropertyOptional({
        description: "Количество участников",
    })
    participantsCount?: number;
    @ApiPropertyOptional({
        description: "Комментарий к бронированию",
    })
    comment?: string;
    @ApiPropertyOptional({
        description: "Статус бронирования",
        enum: ["ACTIVE", "CANCELLED", "COMPLETED"],
    })
    status?: "ACTIVE" | "CANCELLED" | "COMPLETED";
}
