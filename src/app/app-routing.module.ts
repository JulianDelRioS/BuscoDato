import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule),
    canActivate: [authGuard],
  },
  {
    path: 'workers-list',
    loadChildren: () => import('./pages/workers-list/workers-list.module').then( m => m.WorkersListPageModule),
    canActivate: [authGuard]
  },
  {
    path: 'worker',
    loadChildren: () => import('./pages/worker/worker.module').then( m => m.WorkerPageModule)
  },
  {
    path: 'info-personal',
    loadChildren: () => import('./pages/info-personal/info-personal.module').then( m => m.InfoPersonalPageModule)
  },
  {
    path: 'seguridad',
    loadChildren: () => import('./pages/seguridad/seguridad.module').then( m => m.SeguridadPageModule)
  },
  {
    path: 'nuevo-perfil',
    loadChildren: () => import('./pages/crear-perfil-trabajador/crear-perfil-trabajador.module').then( m => m.CrearPerfilTrabajadorModule)
  },
  {
    path: 'resena',
    loadChildren: () => import('./pages/resena/resena.module').then( m => m.ResenaPageModule)
  },
  {
    path: 'resena-lista',
    loadChildren: () => import('./pages/resena-lista/resena-lista.module').then( m => m.ResenaListaPageModule)
  },
  {
    path: 'favoritos',
    loadChildren: () => import('./pages/favoritos/favoritos.module').then( m => m.FavoritosPageModule)
  },
  {
  path: 'resena/:id',
  loadComponent: () => import('./pages/resena/resena.page').then(m => m.ResenaPage)
  },
  {
    path: 'editar-perfil',
    loadChildren: () => import('./pages/editar-perfil/editar-perfil.module').then( m => m.EditarPerfilPageModule)
}


];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
