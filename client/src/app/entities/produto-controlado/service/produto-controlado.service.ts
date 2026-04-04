import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IProdutoControlado, NewProdutoControlado } from '../produto-controlado.model';

export type PartialUpdateProdutoControlado = Partial<IProdutoControlado> & Pick<IProdutoControlado, 'id'>;

export type EntityResponseType = HttpResponse<IProdutoControlado>;
export type EntityArrayResponseType = HttpResponse<IProdutoControlado[]>;

@Injectable({ providedIn: 'root' })
export class ProdutoControladoService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/produto-controlados');

  create(produtoControlado: NewProdutoControlado): Observable<EntityResponseType> {
    return this.http.post<IProdutoControlado>(this.resourceUrl, produtoControlado, { observe: 'response' });
  }

  update(produtoControlado: IProdutoControlado): Observable<EntityResponseType> {
    return this.http.put<IProdutoControlado>(
      `${this.resourceUrl}/${this.getProdutoControladoIdentifier(produtoControlado)}`,
      produtoControlado,
      { observe: 'response' },
    );
  }

  partialUpdate(produtoControlado: PartialUpdateProdutoControlado): Observable<EntityResponseType> {
    return this.http.patch<IProdutoControlado>(
      `${this.resourceUrl}/${this.getProdutoControladoIdentifier(produtoControlado)}`,
      produtoControlado,
      { observe: 'response' },
    );
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http.get<IProdutoControlado>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IProdutoControlado[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getProdutoControladoIdentifier(produtoControlado: Pick<IProdutoControlado, 'id'>): string {
    return produtoControlado.id;
  }

  compareProdutoControlado(o1: Pick<IProdutoControlado, 'id'> | null, o2: Pick<IProdutoControlado, 'id'> | null): boolean {
    return o1 && o2 ? this.getProdutoControladoIdentifier(o1) === this.getProdutoControladoIdentifier(o2) : o1 === o2;
  }

  addProdutoControladoToCollectionIfMissing<Type extends Pick<IProdutoControlado, 'id'>>(
    produtoControladoCollection: Type[],
    ...produtoControladosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const produtoControlados: Type[] = produtoControladosToCheck.filter(isPresent);
    if (produtoControlados.length > 0) {
      const produtoControladoCollectionIdentifiers = produtoControladoCollection.map(produtoControladoItem =>
        this.getProdutoControladoIdentifier(produtoControladoItem),
      );
      const produtoControladosToAdd = produtoControlados.filter(produtoControladoItem => {
        const produtoControladoIdentifier = this.getProdutoControladoIdentifier(produtoControladoItem);
        if (produtoControladoCollectionIdentifiers.includes(produtoControladoIdentifier)) {
          return false;
        }
        produtoControladoCollectionIdentifiers.push(produtoControladoIdentifier);
        return true;
      });
      return [...produtoControladosToAdd, ...produtoControladoCollection];
    }
    return produtoControladoCollection;
  }
}
