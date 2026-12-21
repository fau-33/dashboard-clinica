import { Component, signal } from '@angular/core';
import { BarraNavegacao } from './barra-navegacao/barra-navegacao';
import { MenuLateral } from './menu-lateral/menu-lateral';
import { PainelSimples } from './painel-simples/painel-simples';

@Component({
  selector: 'app-root',
  imports: [BarraNavegacao, MenuLateral, PainelSimples],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
