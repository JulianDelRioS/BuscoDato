import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
import { WorkerProfile } from './../trabajador-perfil.model';
import { PerfilTrabajadorService } from 'src/app/services/perfil-trabajador.service';
import { Trabajador } from 'src/app/interfaces/trabajador';
import { UsuarioService } from 'src/app/services/usuario.service';

@Component({
  selector: 'app-paso4',
  templateUrl: './paso4.page.html',
  styleUrls: ['./paso4.page.scss'],
  standalone: false
})
export class Paso4Page implements OnInit {
  profile: Trabajador;
  isCreatingProfile = false;

  constructor(
    private router: Router,
    private perfilService: PerfilTrabajadorService,
    private loadingController: LoadingController,
    private alertController: AlertController,
    private usuarioService: UsuarioService
  ) {
    this.profile = this.perfilService.getProfile();
  }

  ngOnInit() {
    
  }

  async createProfile() {
    this.isCreatingProfile = true;
    
    const loading = await this.loadingController.create({
      message: 'Creando tu perfil de trabajador...',
      spinner: 'crescent'
    });
    await loading.present();

    try {
      const resp = await this.perfilService.createWorkerProfile();
      console.log('Respuesta crear perfil: ', resp);
      
      if (resp.success) {
        await loading.dismiss();
        this.perfilService.updateProfile({id_trabajador: resp.data.id_trabajador})


        this.router.navigate(['/nuevo-perfil/exito']);
      } else {
        await loading.dismiss();

        if (resp.message)
          await this.showErrorAlert(resp.message);
        else
          await this.showErrorAlert();
      }
    } catch (error) {
      console.log('Ha ocurrido un error al crear un perfil de trabajador: ', error);
      await loading.dismiss();
      await this.showErrorAlert();
    }
    
    this.isCreatingProfile = false;
  }

  async showErrorAlert(message?: string) {
    let mnsj: string;
    if (message)
      mnsj = message;
    else
      mnsj = 'No se pudo crear tu perfil. Por favor, intenta nuevamente.'
    const alert = await this.alertController.create({
      header: 'Error',
      message: mnsj,
      buttons: ['OK']
    });
    await alert.present();
  }

  goBack() {
    this.router.navigate(['/nuevo-perfil/paso3']);
  }




}