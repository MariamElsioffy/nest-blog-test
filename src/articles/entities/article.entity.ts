
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Article {

    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    title: string;
    
    @Column()
    content: string;
    
    // @Column()
    // tags: string;
    
    // @Column({ default: new Date() })
    // publishedAt: Date;
     // store array of strings as JSON in MySQL
  @Column({ type: 'simple-json', nullable: true })
  tags: string[];

  // accept datetime string from request body
  @Column({ type: 'timestamp', nullable: true })
  publishedAt: Date;
}
