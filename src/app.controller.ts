import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';
import path from 'path';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('anamariam')
  greet(): string {
    return this.appService.greetMeme();
  }
  @Post('hello/:name')
  postHello(@Param() pathParam) : string{
    
    return this.appService.postHello(pathParam.name);
  }
}
