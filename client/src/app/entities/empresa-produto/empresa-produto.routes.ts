import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import EmpresaProdutoResolve from './route/empresa-produto-routing-resolve.service';

const empresaProdutoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/empresa-produto.component').then(m => m.EmpresaProdutoComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/empresa-produto-detail.component').then(m => m.EmpresaProdutoDetailComponent),
    resolve: {
      empresaProduto: EmpresaProdutoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/empresa-produto-update.component').then(m => m.EmpresaProdutoUpdateComponent),
    resolve: {
      empresaProduto: EmpresaProdutoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/empresa-produto-update.component').then(m => m.EmpresaProdutoUpdateComponent),
    resolve: {
      empresaProduto: EmpresaProdutoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default empresaProdutoRoute;
