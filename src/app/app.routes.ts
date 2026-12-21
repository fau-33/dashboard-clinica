import { Routes } from '@angular/router';
import { Consulta } from './consulta/consulta';
import { Resumo } from './resumo/resumo';

export const routes: Routes = [
  { path: 'resumo', component: Resumo },
  { path: 'consulta', component: Consulta },
  { path: '**', redirectTo: 'resumo' },
];
