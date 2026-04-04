import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IProdutoControlado } from '../produto-controlado.model';
import { ProdutoControladoService } from '../service/produto-controlado.service';

const produtoControladoResolve = (route: ActivatedRouteSnapshot): Observable<null | IProdutoControlado> => {
  const id = route.params.id;
  if (id) {
    return inject(ProdutoControladoService)
      .find(id)
      .pipe(
        mergeMap((produtoControlado: HttpResponse<IProdutoControlado>) => {
          if (produtoControlado.body) {
            return of(produtoControlado.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default produtoControladoResolve;
