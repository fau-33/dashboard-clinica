import { Component, signal } from '@angular/core';
import { BarraNavegacao } from './barra-navegacao/barra-navegacao';
import { PainelSimples } from './painel-simples/painel-simples';

@Component({
  selector: 'app-root',
  imports: [BarraNavegacao, PainelSimples],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
