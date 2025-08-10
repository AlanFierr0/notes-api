import { Module } from '@nestjs/common';
import {NotesModule} from "./notes/notes.module";
import { CategoryModule } from './category/category.module';

@Module({
  imports: [NotesModule,CategoryModule],
})
export class AppModule {}
