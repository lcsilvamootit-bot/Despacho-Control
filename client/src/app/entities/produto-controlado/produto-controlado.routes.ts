import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import ProdutoControladoResolve from './route/produto-controlado-routing-resolve.service';

const produtoControladoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/produto-controlado.component').then(m => m.ProdutoControladoComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/produto-controlado-detail.component').then(m => m.ProdutoControladoDetailComponent),
    resolve: {
      produtoControlado: ProdutoControladoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/produto-controlado-update.component').then(m => m.ProdutoControladoUpdateComponent),
    resolve: {
      produtoControlado: ProdutoControladoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/produto-controlado-update.component').then(m => m.ProdutoControladoUpdateComponent),
    resolve: {
      produtoControlado: ProdutoControladoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default produtoControladoRoute;
