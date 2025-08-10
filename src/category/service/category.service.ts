import { Inject } from '@nestjs/common';
import { ICategoryService } from './category.service.interface';
import { ICategoryRepository } from '../repository/category.repository.interface';
import { GetCategoryDto } from '../dto/get-category.dto';
import { GetNoteDto } from '../../notes/dto/get-note.dto';
import { NoteCategoryRelation } from '../../notes/dto/note-category.relation';

export class CategoryService implements ICategoryService {
  constructor(
    @Inject(ICategoryRepository) private readonly db: ICategoryRepository,
  ) {
  }

  async createCategory(category: string): Promise<GetCategoryDto> {
    return this.db.createCategory(category);
  }

  async deleteCategory(category: string): Promise<void> {
    return this.db.deleteCategory(category);
  }

  async getCategoryByName(category: string): Promise<GetCategoryDto | null> {
    return this.db.getCategoryByName(category);
  }

  async listAllCategories(): Promise<GetCategoryDto[]> {
    return this.db.listAllCategories();
  }

  async applyCategoryToNote(noteId: number, categoryId: number): Promise<NoteCategoryRelation> {
    return this.db.applyCategoryToNote(noteId, categoryId);
  }

  async getCategoriesByNoteId(noteId: number): Promise<GetCategoryDto[]> {
    return this.db.getCategoriesByNoteId(noteId);
  }

  async getNotesByCategory(category: string): Promise<GetNoteDto[]> {
    const categoryData = await this.db.getCategoryByName(category);
    if (!categoryData) {
      return [];
    }
    return this.db.getNotesByCategoryId(categoryData.id);
  }

  async removeCategoryFromNote(noteId: number, categoryId: number): Promise<void> {
    await this.db.deleteCategoryFromNote(noteId, categoryId);
  }
}