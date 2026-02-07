import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Trabajador } from 'src/app/interfaces/trabajador';
import { PerfilTrabajadorService } from 'src/app/services/perfil-trabajador.service';

@Component({
  selector: 'app-exito',
  templateUrl: './exito.page.html',
  styleUrls: ['./exito.page.scss'],
  standalone: false
})
export class ExitoPage implements OnInit {
  profile: Trabajador | undefined;

  constructor(
    private router: Router,
    private perfilService: PerfilTrabajadorService
  ) {}

  ngOnInit() {
    this.profile = this.perfilService.getProfile();
  }

  viewWorkerProfile() {
    // Aquí navegarías a la página del perfil del trabajador
    // Por ejemplo: this.router.navigate(['/perfil-trabajador', this.profile.id]);
    console.log('Navegar a perfil de trabajador');
    this.router.navigate(['/worker',  this.profile?.id_trabajador]);

     // Por ahora navegar al perfil
  }

  goToHome() {
    // Limpiar el perfil temporal y navegar al home
    this.perfilService.resetProfile();
    this.router.navigate(['/tabs/inicio']);

  }

  getCategoryName(): string {
      
      return this.profile?.categorias[0].nombre || 'Servicio';
  }
}