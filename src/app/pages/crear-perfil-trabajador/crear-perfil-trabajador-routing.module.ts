import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  { 
    path: 'paso1',
    loadChildren: () => import('./paso1/paso1.module').then( m => m.Paso1PageModule)
  },   {
    path: 'paso2',
    loadChildren: () => import('./paso2/paso2.module').then( m => m.Paso2PageModule)
  },
  {
    path: 'paso3',
    loadChildren: () => import('./paso3/paso3.module').then( m => m.Paso3PageModule)
  },
  {
    path: 'paso4',
    loadChildren: () => import('./paso4/paso4.module').then( m => m.Paso4PageModule)
  },
  {
    path: 'exito',
    loadChildren: () => import('./exito/exito.module').then( m => m.ExitoPageModule)
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CrearPerfilTrabajadorRoutingModule { }
