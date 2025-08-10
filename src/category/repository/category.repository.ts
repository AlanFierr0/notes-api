import { PrismaService } from '../../prisma/prisma.service';
import { Inject } from '@nestjs/common';
import { ICategoryRepository } from './category.repository.interface';
import { GetCategoryDto } from '../dto/get-category.dto';
import { GetNoteDto } from '../../notes/dto/get-note.dto';
import { NoteCategoryRelation } from '../../notes/dto/note-category.relation';

export class CategoryRepository implements ICategoryRepository {
  constructor(
    @Inject(PrismaService) private readonly db: PrismaService,
  ) {
  }

  async createCategory(title: string): Promise<GetCategoryDto> {
    return this.db.noteCategory.create({ data: {  title } })
  }

  async deleteCategory(title: string): Promise<void> {
    await this.db.noteCategory.deleteMany({ where: { title }, });

  }

  async getCategoryByName(title: string): Promise<GetCategoryDto | null> {
    return this.db.noteCategory.findFirst({ where: { title }});

  }

  async listAllCategories(): Promise<GetCategoryDto[]> {
    return this.db.noteCategory.findMany({
      select: {
        id: true,
        title: true,
      },
    });

  }

  async applyCategoryToNote(noteId: number, categoryId: number): Promise<NoteCategoryRelation> {
    return this.db.noteToCategory.create({
      data: {
        note: { connect: { id: noteId } },
        category: { connect: { id: categoryId } },
      },
    });
  }

  async getCategoriesByNoteId(noteId: number): Promise<GetCategoryDto[]> {
    return this.db.noteToCategory.findMany({
      where: { noteId },
      select: {
        category: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    }).then(categories => categories.map(c => c.category));
  }

  async getNotesByCategoryId(categoryId: number): Promise<GetNoteDto[]> {
    return this.db.noteToCategory.findMany({
      where: { categoryId },
      select: {
        note: {
          select: {
            id: true,
            title: true,
            body: true,
            archived: true,
          },
        },
      },
    }).then(notes => notes.map(n => n.note));
  }

  async deleteCategoryFromNote(noteId: number, categoryId: number): Promise<void> {
    await this.db.noteToCategory.deleteMany({
      where: {
        noteId,
        categoryId,
      },
    });
  }
}