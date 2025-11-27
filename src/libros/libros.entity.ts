import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('libros')
export class Libro {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  isbn: string;

  @Column()
  titulo: string;

  @Column()
  autor: string;

  @Column()
  editorial: string;

  @Column()
  anio_publicacion: string;

  @Column()
  categoria: string;

  @Column()
  num_paginas: number;

  @Column()
  ubicacion: string;

  @Column()
  estado: boolean;

  @Column()
  copias_disponibles: number;
}
