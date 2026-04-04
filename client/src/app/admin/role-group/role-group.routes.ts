import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import RoleGroupResolve from './route/role-group-routing-resolve.service';

const roleGroupRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/role-group.component').then(m => m.RoleGroupComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/role-group-detail.component').then(m => m.RoleGroupDetailComponent),
    resolve: {
      roleGroup: RoleGroupResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/role-group-update.component').then(m => m.RoleGroupUpdateComponent),
    resolve: {
      roleGroup: RoleGroupResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/role-group-update.component').then(m => m.RoleGroupUpdateComponent),
    resolve: {
      roleGroup: RoleGroupResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default roleGroupRoute;
