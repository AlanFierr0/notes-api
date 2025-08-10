import {INoteRepository} from "./note.repository.interface";
import {CreateNoteDTO} from "../dto/create.note.dto";
import {Inject} from "@nestjs/common";
import {PrismaService} from "../../prisma/prisma.service";
import { GetNoteDto } from '../dto/get-note.dto';

export class NoteRepository implements INoteRepository {
    constructor(@Inject(PrismaService) private readonly db: PrismaService)
    {}

    async createNote(createNote:CreateNoteDTO): Promise<GetNoteDto> {
        return this.db.note.create({ data: createNote });
    }

    async updateNote(editNote:CreateNoteDTO, noteId: number): Promise<GetNoteDto> {
        return this.db.note.update({ data: editNote, where: { id: noteId } });
    }

    async getNoteById(id: number): Promise<GetNoteDto | null> {
        return this.db.note.findUnique({ where: { id } });
    }

    async deleteNote(id: number): Promise<GetNoteDto> {
        return this.db.note.delete({ where: { id } });
    }

    async archiveNote(id: number): Promise<GetNoteDto> {
        return this.db.note.update({ data: { archived: true }, where: { id } });
    }

    async unarchiveNote(id: number): Promise<GetNoteDto> {
        return this.db.note.update({ data: { archived: false }, where: { id } });
    }
    async getActiveNotes(): Promise<GetNoteDto[]> {
        return this.db.note.findMany({ where: { archived: false } });
    }

    async getArchivedNotes(): Promise<GetNoteDto[]> {
        return this.db.note.findMany({ where: { archived: true } });
    }
}