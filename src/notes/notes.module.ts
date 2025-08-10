import {INoteService} from "./service/note.service.interface";
import {NoteService} from "./service/note.service";
import {NoteController} from "./controller/note.controller";
import {Module} from "@nestjs/common";
import {INoteRepository} from "./repository/note.repository.interface";
import {NoteRepository} from "./repository/note.repository";
import { PrismaService } from '../prisma/prisma.service';

export const noteServiceProvider = {
    provide: INoteService,
    useClass: NoteService,
}

export const noteRepositoryProvider = {
    provide: INoteRepository,
    useClass: NoteRepository
}

@Module({
    controllers: [NoteController],
    providers: [noteServiceProvider, noteRepositoryProvider, PrismaService],
})
export class NotesModule {}






