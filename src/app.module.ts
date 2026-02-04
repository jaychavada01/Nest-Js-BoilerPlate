import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from './database/database.module';
import { HealthModule } from './health/health.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // Global ENV
    ConfigModule.forRoot({ isGlobal: true }),
    
    // Global DB connection (TypeORM)
    DatabaseModule,
    HealthModule, // health check

    // Feature modules
    AuthModule,
    UsersModule,
  ],
})
export class AppModule {}
