import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ILicenca } from '../licenca.model';
import { LicencaService } from '../service/licenca.service';

const licencaResolve = (route: ActivatedRouteSnapshot): Observable<null | ILicenca> => {
  const id = route.params.id;
  if (id) {
    return inject(LicencaService)
      .find(id)
      .pipe(
        mergeMap((licenca: HttpResponse<ILicenca>) => {
          if (licenca.body) {
            return of(licenca.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default licencaResolve;
