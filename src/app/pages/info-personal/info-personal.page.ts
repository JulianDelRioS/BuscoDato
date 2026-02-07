import { UsuarioService } from './../../services/usuario.service';
import { Usuario } from './../../interfaces/usuario';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActionSheetController, AlertController, ToastController, LoadingController  } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-personal-info',
  templateUrl: './info-personal.page.html',
  styleUrls: ['./info-personal.page.scss'],
  standalone:false
})
export class InfoPersonalPage implements OnInit {
  personalInfoForm: FormGroup;
  profileImage: string = '';
  userData: Usuario | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private actionSheetCtrl: ActionSheetController,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private usuarioService: UsuarioService
  ) {
    this.personalInfoForm = new FormGroup('');
  }

  async ngOnInit() {
    // Cargar datos del usuario si existen



    this.personalInfoForm = this.formBuilder.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      phone: ['', [Validators.required]],
    });

    this.loadUserData();
  }

  getCurrentDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  async presentImageActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Seleccionar imagen',
      buttons: [
        {
          text: 'Tomar foto',
          icon: 'camera',
          handler: () => {
            this.takePicture(CameraSource.Camera);
          }
        },
        {
          text: 'Elegir de galería',
          icon: 'images',
          handler: () => {
            this.takePicture(CameraSource.Photos);
          }
        },
        {
          text: 'Cancelar',
          icon: 'close',
          role: 'cancel'
        }
      ]
    });
    await actionSheet.present();
  }

  async takePicture(source: CameraSource) {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: source
      });

      this.profileImage = image.dataUrl || '';
    } catch (error) {
      console.error('Error taking picture:', error);
      this.presentToast('Error al tomar la foto', 'danger');
    }
  }

async saveChanges() {
  console.log('=== INICIO saveChanges ===');

  if (this.personalInfoForm.valid) {
    const loading = await this.loadingCtrl.create({
      message: 'Guardando cambios...'
    });
    await loading.present();

    try {
      if (!this.userData) {
        throw new Error('No hay datos del usuario para actualizar');
      }

      // Obtener valores actuales del formulario
      const formValues = this.personalInfoForm.value;
      const datosOriginales = this.userData;

      console.log('=== COMPARACIÓN DE DATOS ===');
      console.log('Datos originales:', datosOriginales);
      console.log('Valores del formulario:', formValues);

      // Crear objeto solo con los campos que cambiaron
      const datosActualizados: any = {};

      // Verificar campo por campo
      const nombreFormulario = formValues.fullName?.trim();
      const emailFormulario = formValues.email?.trim();
      const telefonoFormulario = formValues.phone?.trim();

      if (nombreFormulario && nombreFormulario !== datosOriginales.nombre) {
        datosActualizados.nombre = nombreFormulario;
        console.log('✅ Nombre cambiado:', datosOriginales.nombre, '->', nombreFormulario);
      }

      if (emailFormulario && emailFormulario !== datosOriginales.email) {
        datosActualizados.email = emailFormulario;
        console.log('✅ Email cambiado:', datosOriginales.email, '->', emailFormulario);
      }

      if (telefonoFormulario && telefonoFormulario !== datosOriginales.telefono) {
        datosActualizados.telefono = telefonoFormulario;
        console.log('✅ Teléfono cambiado:', datosOriginales.telefono, '->', telefonoFormulario);
      }

      // Verificar si cambió la foto de perfil
      if (this.profileImage && this.profileImage !== datosOriginales.foto_perfil) {
        datosActualizados.foto_perfil = this.profileImage;
        console.log('✅ Foto de perfil cambiada');
      }

      // Añadir siempre el firebase_uid para identificar el usuario
      datosActualizados.firebase_uid = datosOriginales.firebase_uid;

      console.log('=== DATOS FINALES A ENVIAR ===');
      console.log('Datos para actualizar:', JSON.stringify(datosActualizados, null, 2));

      // Verificar que hay algo que actualizar
      const camposCambiados = Object.keys(datosActualizados).filter(key => key !== 'firebase_uid');
      if (camposCambiados.length === 0) {
        await this.presentToast('No hay cambios para guardar', 'warning');
        return;
      }

      console.log('Campos que cambiaron:', camposCambiados);

      // Llamar al servicio
      console.log('Llamando al servicio actualizarUsuario...');
      const response = await this.usuarioService.actualizarUsuario(datosActualizados);

      console.log('=== RESPUESTA DEL SERVICIO ===');
      console.log('Respuesta:', response);

      await this.presentToast('Información actualizada correctamente', 'success');
      await this.loadUserData();

    } catch (error: any) {
      console.error('=== ERROR EN FRONTEND ===');
      console.error('Error completo:', error);

      let errorMessage = 'Error al guardar los cambios';
      if (error?.error?.message) {
        errorMessage = error.error.message;
      } else if (error?.message) {
        errorMessage = error.message;
      }

      await this.presentToast(errorMessage, 'danger');
    } finally {
      await loading.dismiss();
    }
  } else {
    console.log('Formulario inválido');
    await this.presentToast('Por favor, completa todos los campos requeridos', 'warning');
    this.markFormGroupTouched();
  }
}

  // Método helper para obtener errores del formulario
  private getFormErrors(): any {
    const formErrors: any = {};
    Object.keys(this.personalInfoForm.controls).forEach(key => {
      const controlErrors = this.personalInfoForm.get(key)?.errors;
      if (controlErrors) {
        formErrors[key] = controlErrors;
      }
    });
    return formErrors;
  }

  private async presentToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 3000,
      color: color,
      position: 'top'
    });
    toast.present();
  }

  private markFormGroupTouched() {
    Object.keys(this.personalInfoForm.controls).forEach(key => {
      const control = this.personalInfoForm.get(key);
      control?.markAsTouched();
    });
  }

  private async loadUserData() {
    const loading = await this.loadingCtrl.create({
      message: 'Cargando datos del usuario...'
    });
    await loading.present();

    try {
      // Obtener datos del usuario desde el servicio
      console.log('Intentando obtener datos del usuario...');
      const userData = await this.usuarioService.getUserData();
      console.log('Datos obtenidos del servicio:', userData);

      if (userData) {
        this.userData = userData;

        // Poblar el formulario con los datos del usuario
        this.personalInfoForm.patchValue({
          fullName: this.userData?.nombre || '',
          email: this.userData?.email || '',
          phone: this.userData?.telefono || '',
          // Poblar también los otros campos si existen en tu interfaz Usuario
        });

        // Cargar imagen de perfil si existe
        this.profileImage = this.userData?.foto_perfil || '';

        console.log('Datos del usuario cargados:', this.userData);
        console.log('Formulario poblado con valores:', this.personalInfoForm.value);
        console.log('Estado del formulario válido:', this.personalInfoForm.valid);
      } else {
        console.log('No se encontraron datos del usuario');
        await this.presentToast('No se pudieron cargar los datos del usuario', 'warning');
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      await this.presentToast('Error al cargar los datos del usuario', 'danger');
    } finally {
      await loading.dismiss();
    }
  }

  // Método para refrescar los datos
  async refreshUserData() {
    await this.loadUserData();
  }

  // SOLUCIÓN 2: Agregar método para verificar si el formulario fue modificado
  isFormModified(): boolean {
    if (!this.userData) return false;

    const currentValues = this.personalInfoForm.value;
    const hasChanges =
      currentValues.fullName !== (this.userData.nombre || '') ||
      currentValues.email !== (this.userData.email || '') ||
      currentValues.phone !== (this.userData.telefono || '') ||
      this.profileImage !== (this.userData.foto_perfil || '');

    return hasChanges;
  }

  // Método para habilitar el botón solo si el formulario es válido Y ha sido modificado
  canSave(): boolean {
    return this.personalInfoForm.valid && this.isFormModified();
  }

  // Getters para validación en el template
  get fullName() { return this.personalInfoForm.get('fullName'); }
  get email() { return this.personalInfoForm.get('email'); }
  get phone() { return this.personalInfoForm.get('phone'); }
  get language() { return this.personalInfoForm.get('language'); }
}
