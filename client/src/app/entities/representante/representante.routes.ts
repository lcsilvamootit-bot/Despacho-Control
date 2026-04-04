import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import RepresentanteResolve from './route/representante-routing-resolve.service';

const representanteRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/representante.component').then(m => m.RepresentanteComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/representante-detail.component').then(m => m.RepresentanteDetailComponent),
    resolve: {
      representante: RepresentanteResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/representante-update.component').then(m => m.RepresentanteUpdateComponent),
    resolve: {
      representante: RepresentanteResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/representante-update.component').then(m => m.RepresentanteUpdateComponent),
    resolve: {
      representante: RepresentanteResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default representanteRoute;
