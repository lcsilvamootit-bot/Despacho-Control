import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { PastaComponent } from './list/pasta.component';
import { PastaUpdateComponent } from './update/pasta-update.component';
import { PastaService } from './service/pasta.service';
import { inject } from '@angular/core';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';

const pastaResolve = (id: string) => {
  if (id) {
    return inject(PastaService)
      .find(id)
      .pipe(map(res => res.body));
  }
  return of(null);
};

const pastaRoutes: Routes = [
  {
    path: '',
    component: PastaComponent,
    data: {
      defaultSort: 'id,asc',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    component: PastaUpdateComponent,
    resolve: {
      pasta: () => pastaResolve(''),
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    component: PastaUpdateComponent,
    resolve: {
      pasta: (route: any) => pastaResolve(route.params['id']),
    },
    canActivate: [UserRouteAccessService],
  },
];

export default pastaRoutes;
