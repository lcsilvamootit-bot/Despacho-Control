import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import TaskLembreteResolve from './route/task-lembrete-routing-resolve.service';

const taskLembreteRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/task-lembrete.component').then(m => m.TaskLembreteComponent),
    data: {},
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/task-lembrete-detail.component').then(m => m.TaskLembreteDetailComponent),
    resolve: {
      taskLembrete: TaskLembreteResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/task-lembrete-update.component').then(m => m.TaskLembreteUpdateComponent),
    resolve: {
      taskLembrete: TaskLembreteResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/task-lembrete-update.component').then(m => m.TaskLembreteUpdateComponent),
    resolve: {
      taskLembrete: TaskLembreteResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default taskLembreteRoute;
