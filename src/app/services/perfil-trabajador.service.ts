import { TrabajadorService } from './trabajador.service';
import { UsuarioService } from './usuario.service';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Trabajador } from '../interfaces/trabajador';
import { Usuario } from '../interfaces/usuario';
import { Respuesta } from '../interfaces/respuesta';


@Injectable({
  providedIn: 'root'
})
export class PerfilTrabajadorService {

  private userData: Usuario | undefined;
  private profileData: Trabajador = {
    nombre: '',
    descripcion: '',
    precio_hora: '12000',
    disponibilidad: 'Lunes a Sábado 08:00-18:00',
    ubicacion: '',
    radio_atencion_km: 10,
    activo: true,
    calificacion: 0,
    whatsapp: '',
    instagram: '',
    email: '',
    direccion: '',
    idCategoria: undefined,
    categorias: []
  };

  private profileSubject = new BehaviorSubject<Trabajador>(this.profileData);
  public profile$ = this.profileSubject.asObservable();

  // Estado de loading para el proceso de creación
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private usuarioService: UsuarioService, private trabajadorService: TrabajadorService) {


   }

  async updateProfile(data: Partial<Trabajador>) {
    this.profileData = { ...this.profileData, ...data };
    this.userData = await this.usuarioService.getUserData();
    if (this.userData)
      this.profileData.nombre = this.userData.nombre;
    this.profileSubject.next(this.profileData);

    console.log(this.profileData);

  }

  getProfile(): Trabajador {
    return this.profileData;
  }

  // Método para seleccionar categoría
  selectCategoria(idCategoria: number, nombreCategoria?: string) {
    this.updateProfile({
      idCategoria,
      nombre_categoria: nombreCategoria || ''
    });
  }

  // Obtener la categoría seleccionada
  getSelectedCategoriaId(): number | undefined {
    return this.profileData.idCategoria;
  }

  // Validaciones por paso
  validateStep(stepNumber: number): boolean {
    switch(stepNumber) {
      case 1: // Datos personales
        return !!(this.profileData.nombre && this.profileData.email);
      case 2: // Categorías y servicios
        return !!(this.profileData.idCategoria && this.profileData.descripcion);
      case 3: // Precios y disponibilidad
        return !!(this.profileData.precio_hora && this.profileData.disponibilidad);
      case 4: // Ubicación
        return !!(this.profileData.ubicacion && this.profileData.radio_atencion_km);
      default: 
        return true;
    }
  }

  // Validación completa del perfil
  isProfileComplete(): boolean {
    return this.validateStep(1) && 
           this.validateStep(2) && 
           this.validateStep(3) && 
           this.validateStep(4);
  }

  async createWorkerProfile(): Promise<Respuesta> {
    if (!this.isProfileComplete()) {
      return {
        success: false,
        message: 'El perfil no está completo. Revisa todos los pasos.'
      };
    }

    this.loadingSubject.next(true);
    
    try {
      console.log('Creando perfil de trabajador:', this.profileData);

      this.profileData.idCategoria = this.profileData.categorias[0].id_categoria;  


      return this.trabajadorService.crearTrabajador(this.profileData);
      

    } catch (error) {
      console.error('Error al crear perfil:', error);
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Error desconocido al crear el perfil'
      };
    } finally {
      this.loadingSubject.next(false);
    }
  }




  resetProfile() {
    this.profileData = {
      nombre: '',
      descripcion: '',
      precio_hora: '12000',
      disponibilidad: 'Lunes a Sábado 08:00-18:00',
      ubicacion: '',
      radio_atencion_km: 10,
      verificado: false,
      activo: true,
      nombre_categoria: '',
      calificacion: 0,
      whatsapp: '',
      instagram: '',
      email: '',
      direccion: '',
      idCategoria: undefined,
      categorias: []
    };
    this.profileSubject.next(this.profileData);
  }

  // Método para obtener el progreso del perfil (útil para mostrar progress bar)
  getProfileProgress(): number {
    let completedSteps = 0;
    for (let i = 1; i <= 4; i++) {
      if (this.validateStep(i)) completedSteps++;
    }
    return (completedSteps / 4) * 100;
  }
}