import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IRoleGroup } from '../role-group.model';
import { RoleGroupService } from '../service/role-group.service';

const roleGroupResolve = (route: ActivatedRouteSnapshot): Observable<null | IRoleGroup> => {
  const id = route.params.id;
  if (id) {
    return inject(RoleGroupService)
      .find(id)
      .pipe(
        mergeMap((roleGroup: HttpResponse<IRoleGroup>) => {
          if (roleGroup.body) {
            return of(roleGroup.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default roleGroupResolve;
