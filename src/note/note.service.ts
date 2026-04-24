import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateNoteDto } from './dto/create-note.dto';
import slugify from 'slugify';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NoteService {
  constructor(private readonly prisma: PrismaService) {}

  async createNote(UserId: number, data: CreateNoteDto) {
    const baseSlug = slugify(data.title, { lower: true, strict: true });
    const randomNumber = Math.floor(Math.random() * 1000000);
    const finalSlug = `${baseSlug}-${randomNumber}`;

    const newNote = await this.prisma.note.create({
      data: {
        title: data.title,
        slug: finalSlug,
        content: data.content,
        UserId: UserId,
      },
    });

    return {
      status: true,
      message: 'Note created successfully',
      data: newNote,
    };
  }

  async getNotes(UserId: number) {
    const notes = await this.prisma.note.findMany({
      where: {
        UserId: UserId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
    return {
      status: true,
      message: 'Notes retrieved successfully',
      data: notes,
    };
  }

  async update(userId: number, slug: string, data: UpdateNoteDto) {
    const note = await this.prisma.note.findFirst({
      where: {
        slug: slug,
        UserId: userId,
      },
    });

    if (!note) {
      throw new NotFoundException({
        status: false,
        message: 'Note not found',
        data: null,
      });
    }
    const updateNote = await this.prisma.note.update({
      where: {
        id: note.id,
      },
      data: {
        title: data.title,
        content: data.content,
      },
    });

    return {
      status: true,
      message: 'Note updated successfully',
      data: updateNote,
    };
  }

  async delete(userId: number, slug: string) {
    const note = await this.prisma.note.findFirst({
      where: {
        slug: slug,
        UserId: userId,
      },
    });

    if (!note) {
      throw new NotFoundException({
        status: false,
        message: 'Note not found',
        data: null,
      });
    }

    await this.prisma.note.delete({
      where: {
        id: note.id,
      },
    });

    return {
      status: true,
      message: 'Note deleted successfully',
      data: null,
    };
  }
}
