import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  loading: HTMLIonLoadingElement | undefined;

  constructor(
    private alertController: AlertController, 
    private toastController: ToastController,
    private loadingController: LoadingController
  ) { }

  /**
   * Muestra un loading spinner con un mensaje opcional
   */
  async showLoading(message: string = 'Cargando...') {
    // Si ya hay un loading activo, no creamos uno nuevo
    if (this.loading) {
      return;
    }

    this.loading = await this.loadingController.create({
      message,
      spinner: 'crescent',
      backdropDismiss: false
    });

    await this.loading.present();
  }


  /**
   * Oculta el loading spinner si está activo
   */
  async hideLoading() {
    try {
      if (this.loading) {
        await this.loading.dismiss();
        this.loading = undefined;
      }
    } catch (e) {
      console.warn('Error cerrando loading:', e);
      this.loading = undefined;
    }
  }

  // ========== TOAST METHODS ==========

  /**
   * Muestra un toast básico
   */
  async showToast(message: string, duration: number = 3000, position: 'top' | 'middle' | 'bottom' = 'bottom') {
    const toast = await this.toastController.create({
      message,
      duration,
      position
    });
    await toast.present();
    return toast;
  }

  /**
   * Toast de éxito (verde)
   */
  async showSuccessToast(message: string, duration: number = 3000) {
    const toast = await this.toastController.create({
      message,
      duration,
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle-outline',
      cssClass: 'success-toast'
    });
    await toast.present();
    return toast;
  }

  /**
   * Toast de error (rojo)
   */
  async showErrorToast(message: string, duration: number = 4000) {
    const toast = await this.toastController.create({
      message,
      duration,
      position: 'bottom',
      color: 'danger',
      icon: 'alert-circle-outline',
      cssClass: 'error-toast'
    });
    await toast.present();
    return toast;
  }

  /**
   * Toast de advertencia (amarillo)
   */
  async showWarningToast(message: string, duration: number = 3500) {
    const toast = await this.toastController.create({
      message,
      duration,
      position: 'bottom',
      color: 'warning',
      icon: 'warning-outline',
      cssClass: 'warning-toast'
    });
    await toast.present();
    return toast;
  }

  /**
   * Toast informativo (azul)
   */
  async showInfoToast(message: string, duration: number = 3000) {
    const toast = await this.toastController.create({
      message,
      duration,
      position: 'bottom',
      color: 'primary',
      icon: 'information-circle-outline',
      cssClass: 'info-toast'
    });
    await toast.present();
    return toast;
  }

  /**
   * Toast con botón de acción
   */
  async showActionToast(message: string, actionText: string = 'OK', duration: number = 5000) {
    const toast = await this.toastController.create({
      message,
      duration,
      position: 'bottom',
      buttons: [
        {
          text: actionText,
          role: 'cancel'
        }
      ]
    });
    await toast.present();
    return toast;
  }

  // ========== ALERT METHODS ==========

  /**
   * Alert básico de información
   */
  async showAlert(title: string, message: string, buttonText: string = 'OK') {
    const alert = await this.alertController.create({
      header: title,
      message,
      buttons: [buttonText]
    });
    await alert.present();
    return alert;
  }

  /**
   * Alert de confirmación (Sí/No)
   */
  async showConfirmAlert(title: string, message: string, confirmText: string = 'Confirmar', cancelText: string = 'Cancelar'): Promise<boolean> {
    return new Promise(async (resolve) => {
      const alert = await this.alertController.create({
        header: title,
        message,
        buttons: [
          {
            text: cancelText,
            role: 'cancel',
            handler: () => resolve(false)
          },
          {
            text: confirmText,
            handler: () => resolve(true)
          }
        ]
      });
      await alert.present();
    });
  }

  /**
   * Alert de confirmación destructiva (para acciones peligrosas)
   */
  async showDestructiveAlert(title: string, message: string, confirmText: string = 'Eliminar', cancelText: string = 'Cancelar'): Promise<boolean> {
    return new Promise(async (resolve) => {
      const alert = await this.alertController.create({
        header: title,
        message,
        buttons: [
          {
            text: cancelText,
            role: 'cancel',
            handler: () => resolve(false)
          },
          {
            text: confirmText,
            cssClass: 'alert-button-destructive',
            handler: () => resolve(true)
          }
        ]
      });
      await alert.present();
    });
  }

  /**
   * Alert con input de texto
   */
  async showInputAlert(title: string, message: string, placeholder: string = '', confirmText: string = 'OK', cancelText: string = 'Cancelar'): Promise<string | null> {
    return new Promise(async (resolve) => {
      const alert = await this.alertController.create({
        header: title,
        message,
        inputs: [
          {
            name: 'input',
            type: 'text',
            placeholder
          }
        ],
        buttons: [
          {
            text: cancelText,
            role: 'cancel',
            handler: () => resolve(null)
          },
          {
            text: confirmText,
            handler: (data) => resolve(data.input || null)
          }
        ]
      });
      await alert.present();
    });
  }

  /**
   * Alert con múltiples opciones
   */
  async showOptionsAlert(title: string, message: string, options: Array<{text: string, value: any, icon?: string}>): Promise<any> {
    return new Promise(async (resolve) => {
      const buttons = options.map(option => ({
        text: option.text,
        icon: option.icon,
        handler: () => resolve(option.value)
      }));
      
      buttons.push({
        text: 'Cancelar',
        icon: 'close',
        handler: () => resolve(null)
      });

      const alert = await this.alertController.create({
        header: title,
        message,
        buttons
      });
      await alert.present();
    });
  }

  /**
   * Alert de error con estilo personalizado
   */
  async showErrorAlert(title: string = 'Error', message: string, buttonText: string = 'Entendido') {
    const alert = await this.alertController.create({
      header: title,
      message,
      buttons: [buttonText],
      cssClass: 'error-alert'
    });
    await alert.present();
    return alert;
  }

  /**
   * Alert de éxito con estilo personalizado
   */
  async showSuccessAlert(title: string = 'Éxito', message: string, buttonText: string = 'Genial') {
    const alert = await this.alertController.create({
      header: title,
      message,
      buttons: [buttonText],
      cssClass: 'success-alert'
    });
    await alert.present();
    return alert;
  }

  // ========== UTILITY METHODS ==========

  /**
   * Cierra todos los toasts abiertos
   */
  async dismissAllToasts() {
    const toast = await this.toastController.getTop();
    if (toast) {
      await toast.dismiss();
      // Recursivamente cierra todos los toasts
      await this.dismissAllToasts();
    }
  }

  /**
   * Cierra todos los alerts abiertos
   */
  async dismissAllAlerts() {
    const alert = await this.alertController.getTop();
    if (alert) {
      await alert.dismiss();
      // Recursivamente cierra todos los alerts
      await this.dismissAllAlerts();
    }
  }
}