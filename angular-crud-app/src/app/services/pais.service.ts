import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PaisService {
  private apiUrl = 'http://localhost/api/paises';

  constructor(private http: HttpClient) {}

  listar(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  criar(pais: any): Observable<any> { return this.http.post(this.apiUrl, pais); }
  atualizar(pais: any, id: number): Observable<any> { return this.http.put(`${this.apiUrl}/${id}`, pais); }
  excluir(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}
