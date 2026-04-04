import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IEmpresaProduto, NewEmpresaProduto } from '../empresa-produto.model';

export type PartialUpdateEmpresaProduto = Partial<IEmpresaProduto> & Pick<IEmpresaProduto, 'id'>;

export type EntityResponseType = HttpResponse<IEmpresaProduto>;
export type EntityArrayResponseType = HttpResponse<IEmpresaProduto[]>;

@Injectable({ providedIn: 'root' })
export class EmpresaProdutoService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/empresa-produtos');

  create(empresaProduto: NewEmpresaProduto): Observable<EntityResponseType> {
    return this.http.post<IEmpresaProduto>(this.resourceUrl, empresaProduto, { observe: 'response' });
  }

  update(empresaProduto: IEmpresaProduto): Observable<EntityResponseType> {
    return this.http.put<IEmpresaProduto>(`${this.resourceUrl}/${this.getEmpresaProdutoIdentifier(empresaProduto)}`, empresaProduto, {
      observe: 'response',
    });
  }

  partialUpdate(empresaProduto: PartialUpdateEmpresaProduto): Observable<EntityResponseType> {
    return this.http.patch<IEmpresaProduto>(`${this.resourceUrl}/${this.getEmpresaProdutoIdentifier(empresaProduto)}`, empresaProduto, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IEmpresaProduto>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IEmpresaProduto[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getEmpresaProdutoIdentifier(empresaProduto: Pick<IEmpresaProduto, 'id'>): number {
    return empresaProduto.id;
  }

  compareEmpresaProduto(o1: Pick<IEmpresaProduto, 'id'> | null, o2: Pick<IEmpresaProduto, 'id'> | null): boolean {
    return o1 && o2 ? this.getEmpresaProdutoIdentifier(o1) === this.getEmpresaProdutoIdentifier(o2) : o1 === o2;
  }

  addEmpresaProdutoToCollectionIfMissing<Type extends Pick<IEmpresaProduto, 'id'>>(
    empresaProdutoCollection: Type[],
    ...empresaProdutosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const empresaProdutos: Type[] = empresaProdutosToCheck.filter(isPresent);
    if (empresaProdutos.length > 0) {
      const empresaProdutoCollectionIdentifiers = empresaProdutoCollection.map(empresaProdutoItem =>
        this.getEmpresaProdutoIdentifier(empresaProdutoItem),
      );
      const empresaProdutosToAdd = empresaProdutos.filter(empresaProdutoItem => {
        const empresaProdutoIdentifier = this.getEmpresaProdutoIdentifier(empresaProdutoItem);
        if (empresaProdutoCollectionIdentifiers.includes(empresaProdutoIdentifier)) {
          return false;
        }
        empresaProdutoCollectionIdentifiers.push(empresaProdutoIdentifier);
        return true;
      });
      return [...empresaProdutosToAdd, ...empresaProdutoCollection];
    }
    return empresaProdutoCollection;
  }
}
