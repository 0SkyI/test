import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { PrismaService } from './prisma/prisma.service.js';
import { UserModule } from './user/user.module.js';
import { RoomModule } from './room/room.module.js';
import { BookingModule } from './booking/booking.module.js';
import { UserService } from './user/user.service.js';
import { BookingService } from './booking/booking.service.js';
import { RoomService } from './room/room.service.js';
import { UserController } from './user/user.controller.js';
import { RoomController } from './room/room.controller.js';
import { BookingController } from './booking/booking.controller.js';


@Module({
  imports: [PrismaModule, UserModule, RoomModule, BookingModule],
  controllers: [AppController, UserController, RoomController, BookingController],
  providers: [AppService,PrismaService, UserService, BookingService, RoomService],
})
export class AppModule {}
