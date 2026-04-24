import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { NoteService } from './note.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('note')
export class NoteController {
  constructor(private readonly noteService: NoteService) {}

  @Post()
  createNote(@Request() req, @Body() body: CreateNoteDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
    const userId = req.user.sub;
    return this.noteService.createNote(userId, body);
  }

  @Get()
  getNotes(@Request() req) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
    const userId = req.user.sub;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.noteService.getNotes(userId);
  }

  @Patch(':slug') // <-- URL berubah jadi localhost:3000/note/ide-startup-1234
  update(
    @Request() req,
    @Param('slug') slug: string,
    @Body() body: UpdateNoteDto,
  ) {
    // <-- Ubah jadi param slug
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
    const userId = req.user.sub;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.noteService.update(userId, slug, body);
  }

  @Delete(':slug') // <-- Sama, gunakan slug
  delete(@Request() req, @Param('slug') slug: string) {
    // <-- Ubah jadi param slug
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment,@typescript-eslint/no-unsafe-member-access
    const userId = req.user.sub;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.noteService.delete(userId, slug);
  }
}
