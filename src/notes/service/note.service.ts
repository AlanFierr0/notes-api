import {INoteService} from "./note.service.interface";
import {CreateNoteDTO} from "../dto/create.note.dto";
import { BadRequestException, Inject } from '@nestjs/common';
import {INoteRepository} from "../repository/note.repository.interface";
import { GetNoteDto } from '../dto/get-note.dto';

export class NoteService implements INoteService {
    constructor(
        @Inject(INoteRepository) private readonly db: INoteRepository
    ) {}
    async createNote(createNote: CreateNoteDTO): Promise<GetNoteDto> {
        return await this.db.createNote(createNote);
    }

    async updateNote(editNote: CreateNoteDTO, noteId: number): Promise<GetNoteDto> {
        return await this.db.updateNote(editNote, noteId);
    }

    async getNoteById(id: number): Promise<GetNoteDto | null> {
        return await this.db.getNoteById(id);
    }

    async deleteNote(id: number): Promise<GetNoteDto> {
        return this.db.deleteNote(id);
    }

    async archiveNote(id: number): Promise<GetNoteDto> {
        const note = await this.db.getNoteById(id);
        if (!note) {
            throw new BadRequestException('Note not found');
        }
        if (note.archived) {
            throw new BadRequestException('Note is already archived');
        }
        return this.db.archiveNote(id);
    }

    async unarchiveNote(id: number): Promise<GetNoteDto> {
        const note = await this.db.getNoteById(id);
        if (!note) {
            throw new BadRequestException('Note not found');
        }
        if (!note.archived) {
            throw new BadRequestException('Note is not archived');
        }
        return this.db.unarchiveNote(id);
    }

    async getActiveNotes(): Promise<GetNoteDto[]> {
        return this.db.getActiveNotes().then(notes => notes.filter(note => !note.archived));
    }

    async getArchivedNotes(): Promise<GetNoteDto[]> {
        return this.db.getArchivedNotes().then(notes => notes.filter(note => note.archived));
    }


}