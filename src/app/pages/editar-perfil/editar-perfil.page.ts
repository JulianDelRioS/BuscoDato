import { Component, OnInit } from '@angular/core';
import { AlertController, NavController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { TrabajadorService } from 'src/app/services/trabajador.service';
import { Trabajador } from 'src/app/interfaces/trabajador';
import { UsuarioService } from 'src/app/services/usuario.service';
import { Categoria } from 'src/app/interfaces/categoria';


@Component({
  selector: 'app-editar-perfil',
  templateUrl: './editar-perfil.page.html',
  styleUrls: ['./editar-perfil.page.scss'],
  standalone: false
})
export class EditarPerfilPage implements OnInit {

  selectedCategory: Categoria | undefined;

  // Datos del perfil
  perfil: Trabajador | undefined

  categorias: Categoria[] = [];

  // Para controlar si los datos han cambiado
  datosCambiados = false;

  constructor(
    private alertController: AlertController,
    private toastController: ToastController,
    private router: Router,
    private navctrl: NavController,
    private trabajadorService: TrabajadorService,
    private usuarioService: UsuarioService
  ){};

  ngOnInit() {
    this.trabajadorService.obtenerCategorias().then(res=>{
      console.log('Respuesta obtenerCatergorias: ', res);

      if (res.success){
        this.categorias = res.data;
      }else{
        console.log('Ha ocurrido un error: ', res.message);
      }
      
    }).catch(error=>{
      console.log('Ha ocurrido un error al obtener las categorías: ', error);
    });
    this.cargarDatosPerfil();
  }
  
  async cargarDatosPerfil() {
    const user = await this.usuarioService.getUserData() 
      if(!user || !user.id_trabajador){
        return
      }
    this.trabajadorService.obtenerTrabajadorPorId(user.id_trabajador).then(res=>{
      console.log('Resp obtener trabajador: ', res);
      if (res.success){
        this.perfil = res.data;
        this.selectCategory(this.perfil?.categorias[0]);
      }
    }).catch(err => {
      console.log('Error al obtener trabajador: ', err);

    });
    console.log('Cargando datos del perfil...');
  }

  seleccionarCategoria(categoriaId: string) {
    //this.perfil.categoria = categoriaId;
    this.marcarCambios();
  }

  marcarCambios() {
    this.datosCambiados = true;
  }

  async cambiarFoto() {
    const alert = await this.alertController.create({
      header: 'Cambiar Foto',
      message: 'Selecciona una opción:',
      buttons: [
        {
          text: 'Cámara',
          handler: () => {
            this.tomarFoto();
          }
        },
        {
          text: 'Galería',
          handler: () => {
            this.seleccionarDeGaleria();
          }
        },
        {
          text: 'Cancelar',
          role: 'cancel'
        }
      ]
    });

    await alert.present();
  }

  async tomarFoto() {
    // Implementar funcionalidad de cámara
    const toast = await this.toastController.create({
      message: 'Funcionalidad de cámara en desarrollo',
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }

  async seleccionarDeGaleria() {
    // Implementar selección de galería
    const toast = await this.toastController.create({
      message: 'Funcionalidad de galería en desarrollo',
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }

  async guardarCambios() {
    // Validar datos antes de guardar
    if (!this.validarDatos()) {
      return;
    }

    try {
      // Simular guardado
      // En una implementación real, aquí llamarías a tu servicio para guardar
      await this.simularGuardado();
      
      const toast = await this.toastController.create({
        message: 'Cambios guardados exitosamente',
        duration: 2000,
        position: 'bottom',
        color: 'success'
      });
      await toast.present();

      this.datosCambiados = false;
      // Opcional: navegar hacia atrás
      // this.router.back();
      
    } catch (error) {
      const toast = await this.toastController.create({
        message: 'Error al guardar los cambios',
        duration: 2000,
        position: 'bottom',
        color: 'danger'
      });
      await toast.present();
    }
  }

  private validarDatos(): boolean {
    if (!this.perfil?.whatsapp?.trim()) {
      this.mostrarError('El teléfono es obligatorio');
      return false;
    }

    if (!this.perfil?.descripcion?.trim()) {
      this.mostrarError('La descripción es obligatoria');
      return false;
    }

    if (Number(this.perfil?.precio_hora) <= 0) {
      this.mostrarError('El precio debe ser mayor a 0');
      return false;
    }

    if (!this.perfil.ubicacion?.trim()) {
      this.mostrarError('La zona de trabajo es obligatoria');
      return false;
    }

    if (this.perfil.radio_atencion_km <= 0) {
      this.mostrarError('El radio de atención debe ser mayor a 0');
      return false;
    }

    return true;
  }

  private async mostrarError(mensaje: string) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      position: 'bottom',
      color: 'danger'
    });
    await toast.present();
  }

  private async simularGuardado(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Datos guardados:', this.perfil);
        resolve();
      }, 1000);
    });
  }

  async cancelar() {
    if (this.datosCambiados) {
      const alert = await this.alertController.create({
        header: 'Confirmar',
        message: '¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados.',
        buttons: [
          {
            text: 'No',
            role: 'cancel'
          },
          {
            text: 'Sí, cancelar',
            handler: () => {
              this.navctrl.back();
            }
          }
        ]
      });

      await alert.present();
    } else {
      this.navctrl.back()
    }
  }

  volver() {
    this.cancelar();
  }

  // Método para obtener el icono de la categoría seleccionada
  obtenerIconoCategoria(): string {
    //const categoria = this.categorias.find(cat => cat.id === this.perfil.categoria);
    //return categoria ? categoria.icono : '👨';
    return ''
  }

  selectCategory(category: Categoria | undefined){
    if (category)
      this.selectedCategory = category;
  }

}