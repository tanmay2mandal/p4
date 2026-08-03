import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { StudentsModule } from './students/students.module';
import { PlacementDrivesModule } from './placement_drives/placement_drives.module';
import { ApplicationsModule } from './applications/applications.module';
import { OffersModule } from './offers/offers.module';
import { HistoryModule } from './history/history.module';
import {ConfigModule} from '@nestjs/config'
import { NodemailerModule } from './nodemailer/nodemailer.module';
import { PdfModule } from './pdf/pdf.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { DashboardService } from './dashboard/dashboard.service';
import { DashboardController } from './dashboard/dashboard.controller';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [ConfigModule.forRoot({isGlobal:true}),ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads'
    }),NodemailerModule, PrismaModule, AuthModule, UsersModule, StudentsModule, PlacementDrivesModule, ApplicationsModule, OffersModule, HistoryModule, NodemailerModule, PdfModule, DashboardModule],
  controllers: [AppController, DashboardController],
  providers: [AppService, DashboardService],
})
export class AppModule {}
