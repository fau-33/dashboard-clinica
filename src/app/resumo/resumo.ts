import { CurrencyPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PainelSimples } from '../painel-simples/painel-simples';

@Component({
  selector: 'app-resumo',
  imports: [PainelSimples, CurrencyPipe],
  templateUrl: './resumo.html',
  styleUrl: './resumo.css',
})
export class Resumo implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  resumo: any = null;

  ngOnInit(): void {
    this.http.get('http://www.devup.com.br/php/api-dashboard/api/resumo').subscribe({
      next: (dados) => {
        this.resumo = dados;
        this.cdr.markForCheck();
      },
      error: () => {
        this.resumo = {
          consultas: {
            anteriores: { total: 87 },
            marcadas: { total: 79 },
          },
          faturamento: {
            anterior: { valor: 100000, comparativo: 19 },
            previsao: { valor: 90000, comparativo: -10 },
          },
        };
        this.cdr.markForCheck();
      },
    });
  }
}
