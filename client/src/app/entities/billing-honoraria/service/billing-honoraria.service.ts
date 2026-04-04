import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IBillingHonoraria, NewBillingHonoraria } from '../billing-honoraria.model';

export type PartialUpdateBillingHonoraria = Partial<IBillingHonoraria> & Pick<IBillingHonoraria, 'id'>;
export type EntityResponseType = HttpResponse<IBillingHonoraria>;
export type EntityArrayResponseType = HttpResponse<IBillingHonoraria[]>;

@Injectable({ providedIn: 'root' })
export class BillingHonorariaService {
  protected http = inject(HttpClient);
  protected applicationConfigService = inject(ApplicationConfigService);
  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/billing-honorarias');

  create(billingHonoraria: NewBillingHonoraria): Observable<EntityResponseType> {
    return this.http.post<IBillingHonoraria>(this.resourceUrl, billingHonoraria, { observe: 'response' });
  }

  update(billingHonoraria: IBillingHonoraria): Observable<EntityResponseType> {
    return this.http.put<IBillingHonoraria>(`${this.resourceUrl}`, billingHonoraria, { observe: 'response' });
  }

  partialUpdate(billingHonoraria: PartialUpdateBillingHonoraria): Observable<EntityResponseType> {
    return this.http.patch<IBillingHonoraria>(`${this.resourceUrl}`, billingHonoraria, { observe: 'response' });
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http.get<IBillingHonoraria>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IBillingHonoraria[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getBillingHonorariaIdentifier(billingHonoraria: Pick<IBillingHonoraria, 'id'>): string {
    return billingHonoraria.id;
  }
}
