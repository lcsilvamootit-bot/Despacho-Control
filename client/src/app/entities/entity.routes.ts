import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'empresa',
    data: { pageTitle: 'despachoControlApp.empresa.home.title' },
    loadChildren: () => import('./empresa/empresa.routes'),
  },
  {
    path: 'diretor',
    data: { pageTitle: 'despachoControlApp.diretor.home.title' },
    loadChildren: () => import('./diretor/diretor.routes'),
  },
  {
    path: 'representante',
    data: { pageTitle: 'despachoControlApp.representante.home.title' },
    loadChildren: () => import('./representante/representante.routes'),
  },
  {
    path: 'endereco',
    data: { pageTitle: 'despachoControlApp.endereco.home.title' },
    loadChildren: () => import('./endereco/endereco.routes'),
  },
  {
    path: 'produto-controlado',
    data: { pageTitle: 'despachoControlApp.produtoControlado.home.title' },
    loadChildren: () => import('./produto-controlado/produto-controlado.routes'),
  },
  {
    path: 'empresa-produto',
    data: { pageTitle: 'despachoControlApp.empresaProduto.home.title' },
    loadChildren: () => import('./empresa-produto/empresa-produto.routes'),
  },
  {
    path: 'licenca',
    data: { pageTitle: 'despachoControlApp.licenca.home.title' },
    loadChildren: () => import('./licenca/licenca.routes'),
  },
  {
    path: 'contato',
    data: { pageTitle: 'despachoControlApp.contato.home.title' },
    loadChildren: () => import('./contato/contato.routes'),
  },
  {
    path: 'task-lembrete',
    data: { pageTitle: 'despachoControlApp.taskLembrete.home.title' },
    loadChildren: () => import('./task-lembrete/task-lembrete.routes'),
  },
  {
    path: 'billing-honoraria',
    data: { pageTitle: 'despachoControlApp.billingHonoraria.home.title' },
    loadChildren: () => import('./billing-honoraria/billing-honoraria.routes'),
  },
  {
    path: 'pasta',
    data: { pageTitle: 'despachoControlApp.pasta.home.title' },
    loadChildren: () => import('./pasta/pasta.routes'),
  },
  /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
];

export default routes;
