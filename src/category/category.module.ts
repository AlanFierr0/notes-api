
import {Module} from "@nestjs/common";
import { PrismaService } from '../prisma/prisma.service';
import { CategoryController } from './controller/category.controller';
import { ICategoryRepository } from './repository/category.repository.interface';
import { CategoryRepository } from './repository/category.repository';
import { ICategoryService } from './service/category.service.interface';
import { CategoryService } from './service/category.service';

export const categoryRepositoryProvider = {
    provide: ICategoryRepository,
    useClass: CategoryRepository
}

export const categoryServiceProvider = {
    provide: ICategoryService,
    useClass: CategoryService
}

@Module({
    controllers: [CategoryController],
    providers: [PrismaService, categoryRepositoryProvider,categoryServiceProvider],
})
export class CategoryModule {}






