import { Injectable } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ArticlesService {
constructor(@InjectRepository(Article) private artticleRepository :Repository<Article>) {}
  
async create(createArticleDto: CreateArticleDto) {
    const res=await this .artticleRepository.save(createArticleDto);
    return res;

  }

  async findAll() {
    const articles=await this.artticleRepository.find();
    return articles;
  }

  async findOne(id: number) {
    const article=await this.artticleRepository.findOneBy({id});
    return article;
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {
   const res=await this.artticleRepository.update(id, updateArticleDto);
    return res;
  }

  async remove(id: number) {
    const res=await this.artticleRepository.delete(id);
    return res;
  }
}
