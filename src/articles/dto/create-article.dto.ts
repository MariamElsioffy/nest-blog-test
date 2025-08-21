export class CreateArticleDto {
    title: string;
    content: string;
    tags?: string[];
    publishedAt?: Date;
}
