import { CurrencyPipe } from '@angular/common';
import { ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PainelSimples } from '../painel-simples/painel-simples';
import { ResumoService } from './resumo.service';

@Component({
  selector: 'app-resumo',
  imports: [PainelSimples, CurrencyPipe],
  templateUrl: './resumo.html',
  styleUrl: './resumo.css',
})
export class Resumo implements OnInit {
  private resumoService = inject(ResumoService);
  private destroyRef = inject(DestroyRef);
  private cdr = inject(ChangeDetectorRef);

  resumo: any = null;

  ngOnInit(): void {
    this.resumoService
      .getResumo()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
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
