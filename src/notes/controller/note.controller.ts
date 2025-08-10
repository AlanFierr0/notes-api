
import { CreateNoteDTO } from '../dto/create.note.dto';
import { INoteService } from '../service/note.service.interface';
import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { GetNoteDto } from '../dto/get-note.dto';


@Controller()
export class NoteController {
  constructor(private readonly noteService: INoteService) {}

  @Post('/notes')
  async createNote(@Body() createNote: CreateNoteDTO): Promise<GetNoteDto> {
      return this.noteService.createNote(createNote);
  }

  @Patch('/notes/:id')
  async updateNote(@Body() editNote: CreateNoteDTO, @Param('id', ParseIntPipe) id: number): Promise<GetNoteDto> {
      return this.noteService.updateNote(editNote, id);
  }

  @Get('/notes/:id')
  async getNoteById(@Param('id', ParseIntPipe) id: number): Promise<GetNoteDto | null> {
      return this.noteService.getNoteById(id);
  }

  @Delete('/notes/:id')
  @HttpCode(204)
  async deleteNote(@Param("id", ParseIntPipe) id:number) : Promise<GetNoteDto> {
      return this.noteService.deleteNote(id);
  }

  @Patch('/notes/:id/archive')
  async archiveNote(@Param('id', ParseIntPipe) id: number): Promise<GetNoteDto> {
      return this.noteService.archiveNote(id);
  }

  @Patch('/notes/:id/unarchive')
  async unarchiveNote(@Param('id', ParseIntPipe) id: number): Promise<GetNoteDto> {
      return this.noteService.unarchiveNote(id);
  }

  @Get('/active-notes')
  async getActiveNotes(): Promise<GetNoteDto[]> {
      return this.noteService.getActiveNotes();
  }
  @Get('/archived-notes')
  async getArchivedNotes(): Promise<GetNoteDto[]> {
      return this.noteService.getArchivedNotes();
  }

}
