import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraNavegacao } from './barra-navegacao/barra-navegacao';
import { MenuLateral } from './menu-lateral/menu-lateral';

@Component({
  selector: 'app-root',
  imports: [BarraNavegacao, MenuLateral, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
