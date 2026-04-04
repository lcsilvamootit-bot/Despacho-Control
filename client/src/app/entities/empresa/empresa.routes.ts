import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import EmpresaResolve from './route/empresa-routing-resolve.service';

const empresaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/empresa.component').then(m => m.EmpresaComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./wizard/empresa-wizard.component').then(m => m.EmpresaWizardComponent),
    resolve: {
      empresa: EmpresaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./wizard/empresa-wizard.component').then(m => m.EmpresaWizardComponent),
    resolve: {
      empresa: EmpresaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'wizard',
    loadComponent: () => import('./wizard/empresa-wizard.component').then(m => m.EmpresaWizardComponent),
    resolve: {
      empresa: EmpresaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./wizard/empresa-wizard.component').then(m => m.EmpresaWizardComponent),
    resolve: {
      empresa: EmpresaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default empresaRoute;
