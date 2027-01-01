import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'semantic-elements',
    pathMatch: 'full',
  },
  {
    path: 'semantic-elements',
    loadComponent: () =>
      import('./pocs/semantic-elements/semantic-elements').then((m) => m.SemanticElements),
  },
  {
    path: 'grid-flex',
    loadComponent: () => import('./pocs/grid-flex/grid-flex').then((m) => m.GridFlex),
  },
  {
    path: 'hoisting',
    loadComponent: () => import('./pocs/hoisting/hoisting').then((m) => m.Hoisting),
  },
  {
    path: 'interceptors',
    loadComponent: () =>
      import('./pocs/interceptor-uses/interceptor-uses').then((m) => m.InterceptorUses),
  },
  {
    path: 'content-projection',
    loadComponent: () =>
      import('./pocs/content-projection/content-projection').then((m) => m.ContentProjection),
  },
  {
    path: 'pokemon-todo',
    loadComponent: () => import('./pocs/pokemon-todo/pokemon-todo').then((m) => m.PokemonTodo),
  },
  {
    path: 'pokemon-search',
    loadComponent: () => import('./pocs/live-search/live-search').then((m) => m.LiveSearch),
  },
  {
    path: 'parallel-calls',
    loadComponent: () =>
      import('./pocs/parallel-calls/parallel-calls').then((m) => m.ParallelCalls),
  },
  {
    path: 'share-ops',
    loadComponent: () =>
      import('./pocs/sharing-operators/sharing-operators').then((m) => m.SharingOperators),
  },
  {
    path: 'subjects',
    loadComponent: () => import('./pocs/subjects/subjects').then((m) => m.Subjects),
  },
  {
    path: 'interop',
    loadComponent: () => import('./pocs/interop/interop').then((m) => m.Interop),
  },
  {
    path: 'custom-input',
    loadComponent: () => import('./pocs/custom-input-form/custom-input-form').then((m) => m.CustomInputForm),
  },
  {
    path: 'mem-leak-fix',
    loadComponent: () => import('./pocs/mem-leak-fix/mem-leak-fix').then((m) => m.MemLeakFix),
  },
  {
    path: 'list',
    loadComponent: () => import('./pocs/list/list').then((m) => m.List),
  },
  {
    path: 'effects',
    loadComponent: () => import('./pocs/effects/effects').then((m) => m.Effects),
  },
  {
    path: 'optimize-table',
    loadComponent: () => import('./pocs/app-pokedex-page/app-pokedex-page').then((m) => m.AppPokedexPage),
  },
];
