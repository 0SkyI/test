import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateRoomDto {
    @ApiProperty({
        description: "Название комнаты",
        required:true,
        uniqueItems: true,
    })
    name: string;
    @ApiProperty({
        description: "Этаж комнаты",
        required:true,
    })
    floor: number;
    @ApiProperty({
        description: "Вместимость комнаты",
        required:true,
    })
    capacity: number;
    @ApiProperty({
        description: "Наличие проектора в комнате",
        required:true,
    })
    hasProjector: boolean;
    @ApiProperty({
        description: "Наличие доски в комнате",
        required:true,
    })
    hasBoard: boolean;
    @ApiPropertyOptional({
        description: "Описание комнаты",
        required:false,
    })
    description: string;
    @ApiProperty({
        description: "Доступна ли комната",
        required:true,
    })
    isActive: boolean;
}
