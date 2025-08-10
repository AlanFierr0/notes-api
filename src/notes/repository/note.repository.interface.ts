import {CreateNoteDTO} from "../dto/create.note.dto";
import { GetNoteDto } from '../dto/get-note.dto';

export abstract class INoteRepository {
    abstract createNote(CreateNote: CreateNoteDTO): Promise<GetNoteDto>;
    abstract updateNote(editNote: CreateNoteDTO, noteId: number): Promise<GetNoteDto>;
    abstract getNoteById(id: number): Promise<GetNoteDto | null>;
    abstract deleteNote(id: number): Promise<GetNoteDto>;
    abstract archiveNote(id: number): Promise<GetNoteDto>;
    abstract unarchiveNote(id: number): Promise<GetNoteDto>;
    abstract getActiveNotes(): Promise<GetNoteDto[]>;
    abstract getArchivedNotes(): Promise<GetNoteDto[]>;

}