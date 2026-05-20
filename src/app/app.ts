import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nombre: string = '';
  codigo: string = '';
  curso: string = '';
  mostrarResultado: boolean = false;

  enviar() {
    this.mostrarResultado = true;
  }

  volver() {
    this.mostrarResultado = false;
  }
}