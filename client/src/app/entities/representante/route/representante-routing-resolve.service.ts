import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IRepresentante } from '../representante.model';
import { RepresentanteService } from '../service/representante.service';

const representanteResolve = (route: ActivatedRouteSnapshot): Observable<null | IRepresentante> => {
  const id = route.params.id;
  if (id) {
    return inject(RepresentanteService)
      .find(id)
      .pipe(
        mergeMap((representante: HttpResponse<IRepresentante>) => {
          if (representante.body) {
            return of(representante.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default representanteResolve;
