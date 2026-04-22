import { Component } from '@angular/core';
import { FotoComponent } from './fotos/fotos';
import { FotoService } from './fotos/service/fotos.service';
import { Foto as FotoModel } from './fotos/model/fotos.model';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FotoComponent, FormsModule, CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  fotos: FotoModel[] = [];
  fotoSeleccionada: FotoModel | null = null;

  nombre = '';
  descripcion = '';
  imagen = '';

  defaultImage = 'https://placehold.co/300x180?text=Sin+Imagen';

  // errores
  errorNombre = '';
  errorDescripcion = '';

  constructor(private servicio: FotoService) {
    this.fotos = this.servicio.obtener();
  }

  agregar() {

  this.errorNombre = '';

  let hayError = false;

  if (!this.nombre.trim()) {
    this.errorNombre = 'El nombre es obligatorio';
    hayError = true;
  }

  if (hayError) return;

  const nueva: FotoModel = {
    id: crypto.randomUUID(), // 🔥 ID único
    nombre: this.nombre,
    imagen: this.imagen.trim() || this.defaultImage,
    likes: 0
  };

  this.fotos.push(nueva);
  this.servicio.guardar(this.fotos);

  this.nombre = '';
  this.descripcion = '';
  this.imagen = '';

  this.cerrarFormulario();
}

  darLike(foto: FotoModel) {
    foto.likes++;
    this.servicio.guardar(this.fotos);
  }

  eliminarFoto(id: string) {
  this.fotos = this.fotos.filter(t => t.id !== id);
  this.servicio.guardar(this.fotos);
}

get totalLikes(): number {
  return this.fotos.reduce((total, t) => total + t.likes, 0);
}

  limitarCaracteres(texto: string, max: number): string {
    if (!texto) return '';
    return texto.length > max ? texto.slice(0, max) : texto;
  }

  abrirfoto(t: FotoModel) {
    this.fotoSeleccionada = t;
  }

  cerrarModal() {
    this.fotoSeleccionada = null;
  }

  modalFormularioAbierto = false;

  abrirFormulario() {
    this.modalFormularioAbierto = true;
  }

  cerrarFormulario() {
    this.modalFormularioAbierto = false;
  }
}