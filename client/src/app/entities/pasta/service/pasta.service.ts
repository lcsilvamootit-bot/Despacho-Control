import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IPasta, NewPasta } from '../pasta.model';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';

@Injectable({ providedIn: 'root' })
export class PastaService {
  protected http = inject(HttpClient);
  protected applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/pastas');

  create(pasta: NewPasta): Observable<HttpResponse<IPasta>> {
    return this.http.post<IPasta>(this.resourceUrl, pasta, { observe: 'response' });
  }

  update(pasta: IPasta): Observable<HttpResponse<IPasta>> {
    return this.http.put<IPasta>(`${this.resourceUrl}/${pasta.id}`, pasta, { observe: 'response' });
  }

  find(id: string): Observable<HttpResponse<IPasta>> {
    return this.http.get<IPasta>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<HttpResponse<IPasta[]>> {
    const options = createRequestOption(req);
    return this.http.get<IPasta[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  checkAvailability(numero: number, excludeId?: string): Observable<HttpResponse<{ available: boolean; inUse: boolean }>> {
    const url = excludeId ? `${this.resourceUrl}/check/${numero}/${excludeId}` : `${this.resourceUrl}/check/${numero}`;
    return this.http.get<{ available: boolean; inUse: boolean }>(url, { observe: 'response' });
  }
}
