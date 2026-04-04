import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IRoleItem } from '../role-item.model';
import { RoleItemService } from '../service/role-item.service';

const roleItemResolve = (route: ActivatedRouteSnapshot): Observable<null | IRoleItem> => {
  const id = route.params.id;
  if (id) {
    return inject(RoleItemService)
      .find(id)
      .pipe(
        mergeMap((roleItem: HttpResponse<IRoleItem>) => {
          if (roleItem.body) {
            return of(roleItem.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default roleItemResolve;
