import { ICategoryService } from '../service/category.service.interface';
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { GetNoteDto } from '../../notes/dto/get-note.dto';
import { NoteCategoryRelation } from '../../notes/dto/note-category.relation';

@Controller('category')
export class CategoryController{
  constructor(private readonly categoryService: ICategoryService) {}

  @Post()
  async createCategory(@Body() body: { category: string }) {
    return this.categoryService.createCategory(body.category);
  }

  @Delete()
  async deleteCategory(@Body() body: { category: string }) {
    return this.categoryService.deleteCategory(body.category);
  }

  @Get("all")
  async getAllCategories() {
    return this.categoryService.listAllCategories();
  }

  @Get(":category")
  async getCategoryByName(@Body() body: { category: string }) {
    return this.categoryService.getCategoryByName(body.category);
  }

  @Patch('apply-category')
  async applyCategoryToNote(
    @Body() body: { noteId: number; categoryId: number },
  ): Promise<NoteCategoryRelation> {
    return this.categoryService.applyCategoryToNote(body.noteId, body.categoryId);
  }

  @Patch('remove-category')
  async removeCategoryFromNote(
    @Body() body: { noteId: number; categoryId: number },
  ): Promise<void> {
    return this.categoryService.removeCategoryFromNote(body.noteId, body.categoryId);
  }

  @Get('categories/:noteId')
  async getCategoriesByNoteId(@Param('noteId', ParseIntPipe) noteId: number) {
    return this.categoryService.getCategoriesByNoteId(noteId);
  }


  @Get('notes/:category')
  async getNotesByCategory(@Param() body: { category: string }): Promise<GetNoteDto[]> {
    return this.categoryService.getNotesByCategory(body.category);
  }
}