import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ResumoService {
  private http = inject(HttpClient);

  getResumo() {
    return this.http.get(`${environment.apiUrl}/resumo`);
  }
}
