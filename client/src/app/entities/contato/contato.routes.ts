import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import ContatoResolve from './route/contato-routing-resolve.service';

const contatoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/contato.component').then(m => m.ContatoComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/contato-detail.component').then(m => m.ContatoDetailComponent),
    resolve: {
      contato: ContatoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/contato-update.component').then(m => m.ContatoUpdateComponent),
    resolve: {
      contato: ContatoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/contato-update.component').then(m => m.ContatoUpdateComponent),
    resolve: {
      contato: ContatoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default contatoRoute;
