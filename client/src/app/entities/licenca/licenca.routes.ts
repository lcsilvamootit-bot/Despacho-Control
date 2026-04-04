import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import LicencaResolve from './route/licenca-routing-resolve.service';

const licencaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/licenca.component').then(m => m.LicencaComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/licenca-detail.component').then(m => m.LicencaDetailComponent),
    resolve: {
      licenca: LicencaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/licenca-update.component').then(m => m.LicencaUpdateComponent),
    resolve: {
      licenca: LicencaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/licenca-update.component').then(m => m.LicencaUpdateComponent),
    resolve: {
      licenca: LicencaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default licencaRoute;
