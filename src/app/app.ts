import { Component, signal } from '@angular/core';
import { PainelSimples } from './painel-simples/painel-simples';

@Component({
  selector: 'app-root',
  imports: [PainelSimples],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dashboard-clinica');
}
