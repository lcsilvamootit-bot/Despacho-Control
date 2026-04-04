import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IRepresentante, NewRepresentante } from '../representante.model';

export type PartialUpdateRepresentante = Partial<IRepresentante> & Pick<IRepresentante, 'id'>;

export type EntityResponseType = HttpResponse<IRepresentante>;
export type EntityArrayResponseType = HttpResponse<IRepresentante[]>;

@Injectable({ providedIn: 'root' })
export class RepresentanteService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/representantes');

  create(representante: NewRepresentante): Observable<EntityResponseType> {
    return this.http.post<IRepresentante>(this.resourceUrl, representante, { observe: 'response' });
  }

  update(representante: IRepresentante): Observable<EntityResponseType> {
    return this.http.put<IRepresentante>(`${this.resourceUrl}/${this.getRepresentanteIdentifier(representante)}`, representante, {
      observe: 'response',
    });
  }

  partialUpdate(representante: PartialUpdateRepresentante): Observable<EntityResponseType> {
    return this.http.patch<IRepresentante>(`${this.resourceUrl}/${this.getRepresentanteIdentifier(representante)}`, representante, {
      observe: 'response',
    });
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http.get<IRepresentante>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IRepresentante[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getRepresentanteIdentifier(representante: Pick<IRepresentante, 'id'>): string {
    return representante.id;
  }

  compareRepresentante(o1: Pick<IRepresentante, 'id'> | null, o2: Pick<IRepresentante, 'id'> | null): boolean {
    return o1 && o2 ? this.getRepresentanteIdentifier(o1) === this.getRepresentanteIdentifier(o2) : o1 === o2;
  }

  addRepresentanteToCollectionIfMissing<Type extends Pick<IRepresentante, 'id'>>(
    representanteCollection: Type[],
    ...representantesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const representantes: Type[] = representantesToCheck.filter(isPresent);
    if (representantes.length > 0) {
      const representanteCollectionIdentifiers = representanteCollection.map(representanteItem =>
        this.getRepresentanteIdentifier(representanteItem),
      );
      const representantesToAdd = representantes.filter(representanteItem => {
        const representanteIdentifier = this.getRepresentanteIdentifier(representanteItem);
        if (representanteCollectionIdentifiers.includes(representanteIdentifier)) {
          return false;
        }
        representanteCollectionIdentifiers.push(representanteIdentifier);
        return true;
      });
      return [...representantesToAdd, ...representanteCollection];
    }
    return representanteCollection;
  }
}
