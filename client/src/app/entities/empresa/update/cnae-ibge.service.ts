import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ICnaeIbge {
  id: string;
  descricao: string;
}

@Injectable({ providedIn: 'root' })
export class CnaeIbgeService {
  private http = inject(HttpClient);
  private resourceUrl = 'https://servicodados.ibge.gov.br/api/v2/cnae/subclasses';

  getAtividades(): Observable<ICnaeIbge[]> {
    return this.http.get<any[]>(this.resourceUrl).pipe(
      map(res =>
        res.map(item => ({
          id: item.id,
          descricao: `${item.id} - ${item.descricao}`,
        })),
      ),
    );
  }

  buscarPorTermo(termo: string): Observable<ICnaeIbge[]> {
    return this.getAtividades().pipe(
      map(lista => lista.filter(i => i.id.includes(termo) || i.descricao.toLowerCase().includes(termo.toLowerCase())).slice(0, 50)),
    );
  }
}
