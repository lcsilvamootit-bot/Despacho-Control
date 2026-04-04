import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import RoleItemResolve from './route/role-item-routing-resolve.service';

const roleItemRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/role-item.component').then(m => m.RoleItemComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/role-item-detail.component').then(m => m.RoleItemDetailComponent),
    resolve: {
      roleItem: RoleItemResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/role-item-update.component').then(m => m.RoleItemUpdateComponent),
    resolve: {
      roleItem: RoleItemResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/role-item-update.component').then(m => m.RoleItemUpdateComponent),
    resolve: {
      roleItem: RoleItemResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default roleItemRoute;
