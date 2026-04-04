import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ILicenca, NewLicenca } from '../licenca.model';

export type PartialUpdateLicenca = Partial<ILicenca> & Pick<ILicenca, 'id'>;

type RestOf<T extends ILicenca | NewLicenca> = Omit<T, 'dataEmissao' | 'dataVencimento' | 'dataLimiteRetorno'> & {
  dataEmissao?: string | null;
  dataVencimento?: string | null;
  dataLimiteRetorno?: string | null;
};

export type RestLicenca = RestOf<ILicenca>;

export type NewRestLicenca = RestOf<NewLicenca>;

export type PartialUpdateRestLicenca = RestOf<PartialUpdateLicenca>;

export type EntityResponseType = HttpResponse<ILicenca>;
export type EntityArrayResponseType = HttpResponse<ILicenca[]>;

@Injectable({ providedIn: 'root' })
export class LicencaService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/licencas');

  create(licenca: NewLicenca): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(licenca);
    return this.http
      .post<RestLicenca>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(licenca: ILicenca): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(licenca);
    return this.http
      .put<RestLicenca>(`${this.resourceUrl}/${this.getLicencaIdentifier(licenca)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(licenca: PartialUpdateLicenca): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(licenca);
    return this.http
      .patch<RestLicenca>(`${this.resourceUrl}/${this.getLicencaIdentifier(licenca)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http
      .get<RestLicenca>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestLicenca[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getLicencaIdentifier(licenca: Pick<ILicenca, 'id'>): string {
    return licenca.id;
  }

  compareLicenca(o1: Pick<ILicenca, 'id'> | null, o2: Pick<ILicenca, 'id'> | null): boolean {
    return o1 && o2 ? this.getLicencaIdentifier(o1) === this.getLicencaIdentifier(o2) : o1 === o2;
  }

  addLicencaToCollectionIfMissing<Type extends Pick<ILicenca, 'id'>>(
    licencaCollection: Type[],
    ...licencasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const licencas: Type[] = licencasToCheck.filter(isPresent);
    if (licencas.length > 0) {
      const licencaCollectionIdentifiers = licencaCollection.map(licencaItem => this.getLicencaIdentifier(licencaItem));
      const licencasToAdd = licencas.filter(licencaItem => {
        const licencaIdentifier = this.getLicencaIdentifier(licencaItem);
        if (licencaCollectionIdentifiers.includes(licencaIdentifier)) {
          return false;
        }
        licencaCollectionIdentifiers.push(licencaIdentifier);
        return true;
      });
      return [...licencasToAdd, ...licencaCollection];
    }
    return licencaCollection;
  }

  protected convertDateFromClient<T extends ILicenca | NewLicenca | PartialUpdateLicenca>(licenca: T): RestOf<T> {
    return {
      ...licenca,
      dataEmissao: licenca.dataEmissao?.format(DATE_FORMAT) ?? null,
      dataVencimento: licenca.dataVencimento?.format(DATE_FORMAT) ?? null,
      dataLimiteRetorno: licenca.dataLimiteRetorno?.format(DATE_FORMAT) ?? null,
    };
  }

  protected convertDateFromServer(restLicenca: RestLicenca): ILicenca {
    return {
      ...restLicenca,
      dataEmissao: restLicenca.dataEmissao ? dayjs(restLicenca.dataEmissao) : undefined,
      dataVencimento: restLicenca.dataVencimento ? dayjs(restLicenca.dataVencimento) : undefined,
      dataLimiteRetorno: restLicenca.dataLimiteRetorno ? dayjs(restLicenca.dataLimiteRetorno) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestLicenca>): HttpResponse<ILicenca> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestLicenca[]>): HttpResponse<ILicenca[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
