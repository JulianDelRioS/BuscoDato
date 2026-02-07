import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ResenaListaPage } from './resena-lista.page';

const routes: Routes = [
  {
    path: '',
    component: ResenaListaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ResenaListaPageRoutingModule {}
