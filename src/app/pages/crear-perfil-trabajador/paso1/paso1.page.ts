import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { AlertController, LoadingController, ActionSheetController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { PerfilTrabajadorService } from 'src/app/services/perfil-trabajador.service';

@Component({
  selector: 'app-paso1',
  templateUrl: './paso1.page.html',
  styleUrls: ['./paso1.page.scss'],
  standalone: false
})
export class Paso1Page implements OnInit {

  profileForm!: FormGroup;
  profilePhoto: string = '';

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private actionSheetController: ActionSheetController,
    private perfilTrabajadorService: PerfilTrabajadorService
  ) {
    this.initializeForm();
  }

  ngOnInit() {
    this.loadExistingData();
  }

  private initializeForm() {
    this.profileForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      whatsapp: ['', Validators.required],
      descripcion: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  private loadExistingData() {
    const existingProfile = this.perfilTrabajadorService.getProfile();
    if (existingProfile) {
      this.profileForm.patchValue({
        email: existingProfile.email || '',
        whatsapp: existingProfile.whatsapp || '',
        descripcion: existingProfile.descripcion || ''
      });
    }
  }

  // Getters para facilitar el acceso a los controles en el template
  get emailControl(): AbstractControl {
    return this.profileForm.get('email')!;
  }

  get whatsappControl(): AbstractControl {
    return this.profileForm.get('whatsapp')!;
  }

  get descripcionControl(): AbstractControl {
    return this.profileForm.get('descripcion')!;
  }

  async selectPhoto() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Seleccionar foto',
      buttons: [
        {
          text: 'Cámara',
          icon: 'camera',
          handler: () => {
            this.takePicture(CameraSource.Camera);
          }
        },
        {
          text: 'Galería',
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

      this.profilePhoto = image.dataUrl || '';
    } catch (error) {
      console.error('Error al tomar foto:', error);
      const alert = await this.alertController.create({
        header: 'Error',
        message: 'No se pudo cargar la imagen. Inténtalo de nuevo.',
        buttons: ['OK']
      });
      await alert.present();
    }
  }

  async continue() {
    // Marcar todos los campos como touched para mostrar errores
    this.profileForm.markAllAsTouched();

    if (this.profileForm.invalid) {
      const alert = await this.alertController.create({
        header: 'Datos incompletos',
        message: 'Por favor completa todos los campos obligatorios correctamente.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Guardando información...'
    });
    await loading.present();

    try {
      // Obtener los valores del formulario
      const formValues = this.profileForm.value;
      
      // Actualizar datos en el servicio
      this.perfilTrabajadorService.updateProfile({
        email: formValues.email,
        whatsapp: formValues.whatsapp,
        descripcion: formValues.descripcion
      });

      await loading.dismiss();
      this.router.navigate(['/nuevo-perfil/paso2']);
    } catch (error) {
      await loading.dismiss();
      const alert = await this.alertController.create({
        header: 'Error',
        message: 'Hubo un problema al guardar la información. Inténtalo de nuevo.',
        buttons: ['OK']
      });
      await alert.present();
    }
  }

  goBack() {
    this.router.navigate(['/tabs/perfil']);
  }

  // Método opcional para obtener mensajes de error específicos
  getErrorMessage(controlName: string): string {
    const control = this.profileForm.get(controlName);
    
    if (control?.errors && control.touched) {
      if (control.errors['required']) {
        return `${this.getFieldName(controlName)} es obligatorio`;
      }
      if (control.errors['email']) {
        return 'El formato del email no es válido';
      }
      if (control.errors['pattern']) {
        return 'El formato del teléfono no es válido';
      }
      if (control.errors['minlength']) {
        return `Mínimo ${control.errors['minlength'].requiredLength} caracteres`;
      }
    }
    return '';
  }

  private getFieldName(controlName: string): string {
    const names: { [key: string]: string } = {
      'email': 'El email',
      'whatsapp': 'El teléfono',
      'descripcion': 'La descripción'
    };
    return names[controlName] || controlName;
  }

  onPhoneInput(event: any) {
    let value = event.detail.value;
    
    // Remover todos los caracteres que no sean números
    const numbersOnly = value.replace(/\D/g, '');
    
    // Formatear según la longitud del número
    let formatted = '';
    
    if (numbersOnly.length > 0) {
      // Agregar el código de país (+56 para Chile)
      formatted = '+56';
      
      if (numbersOnly.length > 2) {
        // Agregar el 9 (código móvil)
        formatted += ' 9';
        
        // Agregar los primeros 4 dígitos
        if (numbersOnly.length > 3) {
          const firstPart = numbersOnly.slice(3, 7);
          formatted += ' ' + firstPart;
          
          // Agregar los últimos 4 dígitos
          if (numbersOnly.length > 7) {
            const secondPart = numbersOnly.slice(7, 11);
            formatted += ' ' + secondPart;
          }
        }
      }
    }
  }

}