import { Component, signal } from '@angular/core';
import { BarraNavegacao } from './barra-navegacao/barra-navegacao';
import { MenuLateral } from './menu-lateral/menu-lateral';
import { Resumo } from './resumo/resumo';

@Component({
  selector: 'app-root',
  imports: [BarraNavegacao, MenuLateral, Resumo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
