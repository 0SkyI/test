import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({
        description: "Имя пользователя",
        required: true,
    })
    name: string;
    @ApiProperty({
        description: "Email пользователя",
        required: true,
    })
    email: string;
    @ApiPropertyOptional({
        description: "Отдел пользователя",
        required: false,
    })
    department: string;
    @ApiProperty({
        description: "Статус пользователя",
        required: true,
    })
    isActive: boolean;
}
