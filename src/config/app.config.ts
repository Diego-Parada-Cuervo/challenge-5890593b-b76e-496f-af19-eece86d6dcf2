import { ConfigModule, ConfigService } from '@nestjs/config';

export const appConfig = {
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  inject: [ConfigService],
};