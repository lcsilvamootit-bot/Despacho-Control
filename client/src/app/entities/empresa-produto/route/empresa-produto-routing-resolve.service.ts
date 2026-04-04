import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IEmpresaProduto } from '../empresa-produto.model';
import { EmpresaProdutoService } from '../service/empresa-produto.service';

const empresaProdutoResolve = (route: ActivatedRouteSnapshot): Observable<null | IEmpresaProduto> => {
  const id = route.params.id;
  if (id) {
    return inject(EmpresaProdutoService)
      .find(id)
      .pipe(
        mergeMap((empresaProduto: HttpResponse<IEmpresaProduto>) => {
          if (empresaProduto.body) {
            return of(empresaProduto.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default empresaProdutoResolve;
