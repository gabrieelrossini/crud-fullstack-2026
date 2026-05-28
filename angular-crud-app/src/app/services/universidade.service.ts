import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UniversidadeService {
  private apiUrl = 'http://localhost/api/universidades';

  constructor(private http: HttpClient) {}

  listar(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  criar(data: any): Observable<any> { return this.http.post(this.apiUrl, data); }
  atualizar(data: any, id: number): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, data); }
  excluir(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}
