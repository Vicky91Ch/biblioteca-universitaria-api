import { IsString, IsNumber, IsBoolean } from 'class-validator';

export class CreateLibroDto {
  @IsString()
  isbn: string;

  @IsString()
  titulo: string;

  @IsString()
  autor: string;

  @IsString()
  editorial: string;

  @IsString()
  anio_publicacion: string;

  @IsString()
  categoria: string;

  @IsNumber()
  num_paginas: number;

  @IsString()
  ubicacion: string;

  @IsBoolean()
  estado: boolean;

  @IsNumber()
  copias_diaponibles: number;
}
