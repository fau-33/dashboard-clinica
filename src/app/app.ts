import { Component, signal } from '@angular/core';
import { BarraNavegacao } from './barra-navegacao/barra-navegacao';
import { Consulta } from './consulta/consulta';
import { MenuLateral } from './menu-lateral/menu-lateral';

@Component({
  selector: 'app-root',
  imports: [BarraNavegacao, MenuLateral, Consulta],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
