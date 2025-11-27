import { Module } from '@nestjs/common';
import { LibrosController } from './libros.controller';
import { librosService } from './libros.service';
import { Libro } from './libros.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Libro])],
  controllers: [LibrosController],
  providers: [librosService]
})
export class LibrosModule {}
