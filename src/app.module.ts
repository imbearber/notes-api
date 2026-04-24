import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { NoteModule } from './note/note.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), AuthModule, NoteModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
