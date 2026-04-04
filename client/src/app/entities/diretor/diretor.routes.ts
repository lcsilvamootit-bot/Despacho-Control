import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import DiretorResolve from './route/diretor-routing-resolve.service';

const diretorRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/diretor.component').then(m => m.DiretorComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/diretor-detail.component').then(m => m.DiretorDetailComponent),
    resolve: {
      diretor: DiretorResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/diretor-update.component').then(m => m.DiretorUpdateComponent),
    resolve: {
      diretor: DiretorResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/diretor-update.component').then(m => m.DiretorUpdateComponent),
    resolve: {
      diretor: DiretorResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default diretorRoute;
