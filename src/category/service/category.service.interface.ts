import { GetCategoryDto } from '../dto/get-category.dto';
import { GetNoteDto } from '../../notes/dto/get-note.dto';
import { NoteCategoryRelation } from '../../notes/dto/note-category.relation';

export abstract class ICategoryService {
  abstract createCategory(category: string): Promise<GetCategoryDto>;
  abstract deleteCategory(category: string): Promise<void>;
  abstract listAllCategories(): Promise<GetCategoryDto[]>;
  abstract getCategoryByName(category: string): Promise<GetCategoryDto | null>;
  abstract applyCategoryToNote(noteId: number, categoryId: number): Promise<NoteCategoryRelation>;
  abstract removeCategoryFromNote(noteId: number, categoryId: number): Promise<void>;
  abstract getCategoriesByNoteId(noteId: number): Promise<GetCategoryDto[]>;
  abstract getNotesByCategory(category: string): Promise<GetNoteDto[]>;
}