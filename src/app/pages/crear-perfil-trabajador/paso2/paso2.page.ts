import { TrabajadorService } from './../../../services/trabajador.service';
// step2-category.page.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { PerfilTrabajadorService } from 'src/app/services/perfil-trabajador.service';
import { Category, WorkerProfile } from '../trabajador-perfil.model';
import { Categoria } from 'src/app/interfaces/categoria';
import { Trabajador } from 'src/app/interfaces/trabajador';

@Component({
  selector: 'app-step2-category',
  templateUrl: './paso2.page.html',
  styleUrls: ['./paso2.page.scss'],
  standalone: false
})
export class Paso2Page implements OnInit {
  profile: Trabajador;
  categories: Categoria[] = [];
  selectedCategory: Categoria | undefined;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private workerProfileService: PerfilTrabajadorService,
    private trabajadorService: TrabajadorService
  ) {
    this.profile = this.workerProfileService.getProfile();
  }

  ngOnInit() {
    this.selectedCategory = this.profile.categorias[0];;

    this.trabajadorService.obtenerCategorias().then(res=>{
      console.log('Respuesta obtenerCatergorias: ', res);

      
      if (res.success){
        this.categories = res.data;
      }else{
        console.log('Ha ocurrido un error: ', res.message);
      }
      
    }).catch(error=>{
      console.log('Ha ocurrido un error al obtener las categorías: ', error);
    });
  }

  selectCategory(category: Categoria) {
    if (category)
      this.selectedCategory = category;
  }

  async continue() {
    if (!this.isValidForm()) {
      const alert = await this.alertController.create({
        header: 'Datos incompletos',
        message: 'Por favor selecciona una categoría y describe tus servicios específicos.',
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
    this.workerProfileService.updateProfile({
      categorias: [this.selectedCategory || {}],
      idCategoria: this.selectedCategory?.id_categoria
    });

    await loading.dismiss();
    this.router.navigate(['/nuevo-perfil/paso3']);
  }

  private isValidForm(): boolean {
    return !!(this.selectedCategory);
  }

  goBack() {
    this.router.navigate(['/nuevo-perfil/paso1']);
  }

}