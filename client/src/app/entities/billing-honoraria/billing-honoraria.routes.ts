import { Routes } from '@angular/router';
import { ASC } from 'app/config/navigation.constants';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

const billingHonorariaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/billing-honoraria.component').then(m => m.BillingHonorariaComponent),
    data: {
      defaultSort: 'id,' + ASC,
    },
    // canActivate: [UserRouteAccessService], // Uncomment if needed
  },
];

export default billingHonorariaRoute;
