import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IRoleItem, NewRoleItem } from '../role-item.model';

export type PartialUpdateRoleItem = Partial<IRoleItem> & Pick<IRoleItem, 'id'>;

export type EntityResponseType = HttpResponse<IRoleItem>;
export type EntityArrayResponseType = HttpResponse<IRoleItem[]>;

@Injectable({ providedIn: 'root' })
export class RoleItemService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/role-items');

  create(roleItem: NewRoleItem): Observable<EntityResponseType> {
    return this.http.post<IRoleItem>(this.resourceUrl, roleItem, { observe: 'response' });
  }

  update(roleItem: IRoleItem): Observable<EntityResponseType> {
    return this.http.put<IRoleItem>(`${this.resourceUrl}/${this.getRoleItemIdentifier(roleItem)}`, roleItem, { observe: 'response' });
  }

  partialUpdate(roleItem: PartialUpdateRoleItem): Observable<EntityResponseType> {
    return this.http.patch<IRoleItem>(`${this.resourceUrl}/${this.getRoleItemIdentifier(roleItem)}`, roleItem, { observe: 'response' });
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http.get<IRoleItem>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IRoleItem[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getRoleItemIdentifier(roleItem: Pick<IRoleItem, 'id'>): string {
    return roleItem.id;
  }

  compareRoleItem(o1: Pick<IRoleItem, 'id'> | null, o2: Pick<IRoleItem, 'id'> | null): boolean {
    return o1 && o2 ? this.getRoleItemIdentifier(o1) === this.getRoleItemIdentifier(o2) : o1 === o2;
  }

  addRoleItemToCollectionIfMissing<Type extends Pick<IRoleItem, 'id'>>(
    roleItemCollection: Type[],
    ...roleItemsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const roleItems: Type[] = roleItemsToCheck.filter(isPresent);
    if (roleItems.length > 0) {
      const roleItemCollectionIdentifiers = roleItemCollection.map(roleItemItem => this.getRoleItemIdentifier(roleItemItem));
      const roleItemsToAdd = roleItems.filter(roleItemItem => {
        const roleItemIdentifier = this.getRoleItemIdentifier(roleItemItem);
        if (roleItemCollectionIdentifiers.includes(roleItemIdentifier)) {
          return false;
        }
        roleItemCollectionIdentifiers.push(roleItemIdentifier);
        return true;
      });
      return [...roleItemsToAdd, ...roleItemCollection];
    }
    return roleItemCollection;
  }
}
