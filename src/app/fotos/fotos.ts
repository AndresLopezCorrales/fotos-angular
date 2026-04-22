import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Foto } from './model/fotos.model';

@Component({
  selector: 'app-foto',
  imports: [],
  templateUrl: './fotos.html',
  styleUrl: './fotos.css',
})
export class FotoComponent {

  @Input() foto!: Foto;

  @Output() like = new EventEmitter<void>();
  @Output() ver = new EventEmitter<void>();
  @Output() eliminar = new EventEmitter<string>();

  darLike() {
    this.like.emit();
  }

  abrir() {
    this.ver.emit();
  }

  borrar() {
  this.eliminar.emit(this.foto.id);
}

}