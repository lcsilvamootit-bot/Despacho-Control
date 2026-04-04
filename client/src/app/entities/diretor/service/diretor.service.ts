import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IDiretor, NewDiretor } from '../diretor.model';

export type PartialUpdateDiretor = Partial<IDiretor> & Pick<IDiretor, 'id'>;

export type EntityResponseType = HttpResponse<IDiretor>;
export type EntityArrayResponseType = HttpResponse<IDiretor[]>;

@Injectable({ providedIn: 'root' })
export class DiretorService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/diretors');

  create(diretor: NewDiretor): Observable<EntityResponseType> {
    return this.http.post<IDiretor>(this.resourceUrl, diretor, { observe: 'response' });
  }

  update(diretor: IDiretor): Observable<EntityResponseType> {
    return this.http.put<IDiretor>(`${this.resourceUrl}/${this.getDiretorIdentifier(diretor)}`, diretor, { observe: 'response' });
  }

  partialUpdate(diretor: PartialUpdateDiretor): Observable<EntityResponseType> {
    return this.http.patch<IDiretor>(`${this.resourceUrl}/${this.getDiretorIdentifier(diretor)}`, diretor, { observe: 'response' });
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http.get<IDiretor>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IDiretor[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getDiretorIdentifier(diretor: Pick<IDiretor, 'id'>): string {
    return diretor.id;
  }

  compareDiretor(o1: Pick<IDiretor, 'id'> | null, o2: Pick<IDiretor, 'id'> | null): boolean {
    return o1 && o2 ? this.getDiretorIdentifier(o1) === this.getDiretorIdentifier(o2) : o1 === o2;
  }

  addDiretorToCollectionIfMissing<Type extends Pick<IDiretor, 'id'>>(
    diretorCollection: Type[],
    ...diretorsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const diretors: Type[] = diretorsToCheck.filter(isPresent);
    if (diretors.length > 0) {
      const diretorCollectionIdentifiers = diretorCollection.map(diretorItem => this.getDiretorIdentifier(diretorItem));
      const diretorsToAdd = diretors.filter(diretorItem => {
        const diretorIdentifier = this.getDiretorIdentifier(diretorItem);
        if (diretorCollectionIdentifiers.includes(diretorIdentifier)) {
          return false;
        }
        diretorCollectionIdentifiers.push(diretorIdentifier);
        return true;
      });
      return [...diretorsToAdd, ...diretorCollection];
    }
    return diretorCollection;
  }
}
