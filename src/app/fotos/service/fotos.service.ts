import { Injectable } from '@angular/core';
import { Foto } from '../model/fotos.model';

@Injectable({
    providedIn: 'root'
})
export class FotoService {

    private key = 'fotos';

    obtener(): Foto[] {
        const data = localStorage.getItem(this.key);
        return data ? JSON.parse(data) : [];
    }

    guardar(tarjetas: Foto[]) {
        localStorage.setItem(this.key, JSON.stringify(tarjetas));
    }
}