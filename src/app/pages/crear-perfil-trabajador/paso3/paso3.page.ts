import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { PerfilTrabajadorService } from 'src/app/services/perfil-trabajador.service';
import { WorkerProfile } from '../trabajador-perfil.model';
import { IonHeader, IonBackButton } from "@ionic/angular/standalone";
import { Trabajador } from 'src/app/interfaces/trabajador';

@Component({
  selector: 'app-step3-pricing',
  templateUrl: './paso3.page.html',
  styleUrls: ['./paso3.page.scss'],
  standalone: false
})
export class Paso3Page implements OnInit {
  profile: Trabajador;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private perfilTrabajadorService: PerfilTrabajadorService
  ) {
    this.profile = this.perfilTrabajadorService.getProfile();
  }

  ngOnInit() {
    // Inicializar con valores por defecto si están vacíos
    if (!this.profile.ubicacion) {
      this.profile.ubicacion = '';
    }
  }

  formatPrice(event: any) {
    // Formatear el precio mientras se escribe
    let value = event.target.value;
    if (value) {
      // Remover caracteres no numéricos
      value = value.toString().replace(/\D/g, '');
      this.profile.precio_hora = value;
    }
  }

  async continue() {
    if (!this.isValidForm()) {
      const alert = await this.alertController.create({
        header: 'Datos incompletos',
        message: 'Por favor completa todos los campos obligatorios.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Guardando información...'
    });
    await loading.present();

    // Actualizar datos en el servicio
    this.perfilTrabajadorService.updateProfile({
      precio_hora: this.profile.precio_hora,
      ubicacion: this.profile.ubicacion,
      radio_atencion_km: this.profile.radio_atencion_km,
      disponibilidad: this.profile.disponibilidad
    });

    await loading.dismiss();
    this.router.navigate(['/nuevo-perfil/paso4']);
  }

  private isValidForm(): boolean {
    return !!(
      parseInt(this.profile.precio_hora || '0') > 0 &&
      this.profile.ubicacion &&
      this.profile.ubicacion.trim() &&
      this.profile.radio_atencion_km > 0
    );
  }

  goBack() {
    this.router.navigate(['/nuevo-perfil/paso2']);
  }

}