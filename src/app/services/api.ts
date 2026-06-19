import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // URL da API que criamos no Node.js
  private apiUrl = 'http://localhost:3005/minha-api/frutas';

  constructor(private http: HttpClient) { }

  // Método que vai buscar as frutas no backend
  getFrutas(): Observable<any> { //TODO any ou uma interface para as frutas e usar Observable<Fruta[]>
    return this.http.get(this.apiUrl);
  }
}