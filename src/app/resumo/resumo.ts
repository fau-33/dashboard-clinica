import { CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';
import { PainelSimples } from '../painel-simples/painel-simples';

@Component({
  selector: 'app-resumo',
  imports: [PainelSimples, CurrencyPipe],
  templateUrl: './resumo.html',
  styleUrl: './resumo.css',
})
export class Resumo {
  resumo = {
    consultas: {
      anteriores: { total: 87 },
      marcadas: { total: 79 },
    },
    faturamento: {
      anterior: { valor: 100000, comparativo: 19 },
      previsao: { valor: 90000, comparativo: -10 },
    },
  };
}
