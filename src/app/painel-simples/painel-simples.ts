import { Component, input } from '@angular/core';

@Component({
  selector: 'app-painel-simples',
  imports: [],
  templateUrl: './painel-simples.html',
  styleUrl: './painel-simples.css',
})
export class PainelSimples {
  titulo = input<string>('');
  col = input<string | number>(6);
  tipo = input<string>('info');
}
