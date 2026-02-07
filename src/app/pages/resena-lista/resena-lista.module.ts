import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ResenaListaPageRoutingModule } from './resena-lista-routing.module';

import { ResenaListaPage } from './resena-lista.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ResenaListaPageRoutingModule
  ],
  declarations: [ResenaListaPage]
})
export class ResenaListaPageModule {}
