import { Routes } from '@angular/router';
/* jhipster-needle-add-admin-module-import - JHipster will add admin modules imports here */

const routes: Routes = [
  {
    path: 'user-management',
    loadChildren: () => import('./user-management/user-management.route'),
    title: 'userManagement.home.title',
  },
  {
    path: 'docs',
    loadComponent: () => import('./docs/docs.component'),
    title: 'global.menu.admin.apidocs',
  },
  {
    path: 'role-group',
    data: { pageTitle: 'despachoControlApp.roleGroup.home.title' },
    loadChildren: () => import('./role-group/role-group.routes'),
  },
  {
    path: 'role-item',
    data: { pageTitle: 'despachoControlApp.roleItem.home.title' },
    loadChildren: () => import('./role-item/role-item.routes'),
  },
  /* jhipster-needle-add-admin-route - JHipster will add admin routes here */
];

export default routes;
