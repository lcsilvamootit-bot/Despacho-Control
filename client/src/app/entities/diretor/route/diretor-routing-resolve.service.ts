import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IDiretor } from '../diretor.model';
import { DiretorService } from '../service/diretor.service';

const diretorResolve = (route: ActivatedRouteSnapshot): Observable<null | IDiretor> => {
  const id = route.params.id;
  if (id) {
    return inject(DiretorService)
      .find(id)
      .pipe(
        mergeMap((diretor: HttpResponse<IDiretor>) => {
          if (diretor.body) {
            return of(diretor.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default diretorResolve;
