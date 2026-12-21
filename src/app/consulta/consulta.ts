import { Component } from '@angular/core';
import { ConsultaPorEspecialidade } from './consulta-por-especialidade/consulta-por-especialidade';

@Component({
  selector: 'app-consulta',
  imports: [ConsultaPorEspecialidade],
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta {
  consultas = {
    realizadas: [
      { especialidade: 'Cardiologia', quantidade: 20 },
      { especialidade: 'Clínica Geral', quantidade: 30 },
      { especialidade: 'Dermatologia', quantidade: 14 },
      { especialidade: 'Gastroenterologia', quantidade: 10 },
      { especialidade: 'Pediatria', quantidade: 13 },
    ],
    marcadas: [
      { especialidade: 'Cardiologia', quantidade: 19 },
      { especialidade: 'Clínica Geral', quantidade: 28 },
      { especialidade: 'Dermatologia', quantidade: 13 },
      { especialidade: 'Gastroenterologia', quantidade: 8 },
      { especialidade: 'Pediatria', quantidade: 11 },
    ],
  };
}
