import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})

export class TabsPage implements OnInit{

  esTrabajador: boolean = false;

  constructor(private usuarioService: UsuarioService) {}

  async ngOnInit() {

  }

  async ionViewWillEnter(){
    const id_trabajador = (await this.usuarioService.getUserData())?.id_trabajador;
    console.log(id_trabajador);
    if (id_trabajador)
      this.esTrabajador= true;
  }

}
