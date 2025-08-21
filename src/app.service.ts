import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! ya mariam, ana mabsoota awiiii en rabina yassarli l bdayaa di';
  }
  greetMeme(): string {
    return 'Hello meme!';
  }
  postHello(x): string { 
    return 'Hello '+x;
  }
  
}
