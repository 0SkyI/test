import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateBookingDto {
    @ApiProperty({
        description: "ID пользователя, который создает бронирование",
        required: true,
    })
    userId: number;
    @ApiProperty({
        description: "ID комнаты, которую нужно забронировать",
        required: true,
    })
    roomId: number;
    @ApiProperty({
        description: "Дата и время начала бронирования",
        required: true,
    })
    startTime: Date;
    @ApiProperty({
        description: "Дата и время окончания бронирования",
        required: true,
    })
    endTime: Date;
    @ApiProperty({
        description: "Цель бронирования",
        required: true,
    })
    purpose: string;
    @ApiProperty({
        description: "Количество участников",
        required: true,
    })
    participantsCount: number;
    @ApiPropertyOptional({
        description: "Комментарий к бронированию",
        required: false,
    })
    comment: string;
}
