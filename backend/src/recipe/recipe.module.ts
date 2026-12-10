import { Module } from '@nestjs/common';
import { RecipeController } from './recipe.controller';
import { RecipeService } from './recipe.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RECIPE } from './recipe.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RECIPE])],
  controllers: [RecipeController],
  providers: [RecipeService],
})
export class RecipeModule {}
