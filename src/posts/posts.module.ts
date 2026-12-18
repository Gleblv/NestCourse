import { Module } from '@nestjs/common';
import { PostsService } from './posts.service.js';
import { PostsController } from './posts.controller.js';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '../users/users.model.js';
import { FilesModule } from '../files/files.module.js';
import { Post } from './posts.model.js';

@Module({
  providers: [PostsService],
  controllers: [PostsController],
  imports: [SequelizeModule.forFeature([User, Post]), FilesModule],
})
export class PostsModule {}
