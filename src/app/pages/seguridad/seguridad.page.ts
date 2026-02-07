import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController, NavController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';
import { contrasenasCoincidenValidator } from 'src/app/validators/contrasenas-coinciden.validator';

@Component({
  selector: 'app-security',
  templateUrl: './seguridad.page.html',
  styleUrls: ['./seguridad.page.scss'],
  standalone: false
})
export class SeguridadPage implements OnInit {
  securityForm: FormGroup;
  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private alertController: AlertController,
    private loadingController: LoadingController,
    private toastController: ToastController,
    private authService: AuthService,
    private navController: NavController,
  ) {
    this.securityForm = this.formBuilder.group({
      currentPassword: ['', [Validators.required, Validators.minLength(6)]],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(8)      ]],
      confirmPassword: ['', [Validators.required]]
    },
      {validators: contrasenasCoincidenValidator('newPassword', 'confirmPassword')}
  );
  }

  ngOnInit() {}

  // Alternar visibilidad de contraseña
  togglePasswordVisibility(field: string) {
    switch (field) {
      case 'current':
        this.showCurrentPassword = !this.showCurrentPassword;
        break;
      case 'new':
        this.showNewPassword = !this.showNewPassword;
        break;
      case 'confirm':
        this.showConfirmPassword = !this.showConfirmPassword;
        break;
    }
  }

  // Obtener mensajes de error para los campos
  getErrorMessage(fieldName: string): string {
    const field = this.securityForm.get(fieldName);
    
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return 'Este campo es obligatorio';
      }
      if (field.errors['minlength']) {
        return fieldName === 'currentPassword' 
          ? 'La contraseña debe tener al menos 6 caracteres'
          : 'La contraseña debe tener al menos 8 caracteres';
      }
      if (field.errors['pattern']) {
        return 'La contraseña debe incluir mayúscula, minúscula, número y carácter especial';
      }
      if (field.errors['passwordMismatch']) {
        return 'Las contraseñas no coinciden';
      }
    }
    
    return '';
  }

  // Validar si un campo tiene errores
  hasError(fieldName: string): boolean {
    const field = this.securityForm.get(fieldName);
    return !!(field?.errors && field.touched);
  }

  // Actualizar contraseña
  async updatePassword() {
    if (this.securityForm.valid) {
      const loading = await this.loadingController.create({
        message: 'Actualizando contraseña...'
      });
      await loading.present();

      try {
        const { currentPassword, newPassword } = this.securityForm.value;

        // Usar el método del servicio para cambiar contraseña
        await this.authService.changePassword(currentPassword, newPassword);

        await loading.dismiss();
        
        // Mostrar mensaje de éxito
        const toast = await this.toastController.create({
          message: 'Contraseña actualizada correctamente',
          duration: 3000,
          position: 'top',
          color: 'success'
        });
        await toast.present();

        // Limpiar formulario
        this.securityForm.reset();
        
        // Volver a la página anterior
        this.navController.back();

      } catch (error: any) {
        await loading.dismiss();
        
        let errorMessage = 'Error al actualizar la contraseña';
        
        // Manejar errores específicos de Firebase
        switch (error.code) {
          case 'auth/wrong-password':
            errorMessage = 'La contraseña actual es incorrecta';
            break;
          case 'auth/weak-password':
            errorMessage = 'La nueva contraseña es muy débil';
            break;
          case 'auth/requires-recent-login':
            errorMessage = 'Por seguridad, necesitas iniciar sesión nuevamente';
            break;
          case 'auth/invalid-credential':
            errorMessage = 'La contraseña actual es incorrecta';
            break;
          default:
            errorMessage = error.message || 'Error desconocido';
        }

        const alert = await this.alertController.create({
          header: 'Error',
          message: errorMessage,
          buttons: ['OK']
        });
        await alert.present();
      }
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.securityForm.controls).forEach(key => {
        this.securityForm.get(key)?.markAsTouched();
      });
    }
  }

  // Volver a la página anterior
  goBack() {
    this.navController.back();
  }
}