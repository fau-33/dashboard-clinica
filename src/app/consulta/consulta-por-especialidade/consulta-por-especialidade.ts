import { Component, input } from '@angular/core';
import { PainelSimples } from '../../painel-simples/painel-simples';

@Component({
  selector: 'app-consulta-por-especialidade',
  imports: [PainelSimples],
  templateUrl: './consulta-por-especialidade.html',
  styleUrl: './consulta-por-especialidade.css',
})
export class ConsultaPorEspecialidade {
  titulo = input<string>('');
  consultas = input<{ especialidade: string; quantidade: number }[]>([]);
}
