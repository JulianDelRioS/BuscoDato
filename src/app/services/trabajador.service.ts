import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Respuesta } from '../interfaces/respuesta';
import { AuthService } from './auth.service';
import { Trabajador } from '../interfaces/trabajador';

@Injectable({
  providedIn: 'root'
})
export class TrabajadorService {


  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient, private authService: AuthService) {}



  private async getAuthHeaders(): Promise<HttpHeaders> {
    const token = await this.authService.getToken();
    if (!token) throw new Error('Usuario no autenticado');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

    /**
 * Obtener trabajador por ID.
 * @param idTrabajador ID del trabajador
 * @returns El trabajador con el id
 */
async obtenerTrabajadorPorId(idTrabajador: number): Promise<Respuesta> {

  const idToken = await this.authService.getToken();
    if (!idToken) {
      throw new Error('Usuario no autenticado');
    }
  const headers = await this.getAuthHeaders();
  
  const url = `${this.baseUrl}/api/profesionales/${idTrabajador}`;
  return await lastValueFrom(this.http.get<Respuesta>(url, {headers}));
}


  /**
 * Obtener trabajadores filtrados por ID de categoría.
 * @param idCategoria ID de la categoría
 * @returns Lista de trabajadores
 */
async obtenerTrabajadoresPorCategoria(idCategoria: number): Promise<Respuesta> {
  const url = `${this.baseUrl}/api/profesionales/categoria/${idCategoria}`;
  return await lastValueFrom(this.http.get<Respuesta>(url));
}


async obtenerResenasPorIdTrabajador(idTrabajador: number): Promise<Respuesta> {
  const url = `${this.baseUrl}/api/calificacion/${idTrabajador}/calificaciones`;
  return await lastValueFrom(this.http.get<Respuesta>(url));
}




  /**
   * Obtener todas las categorías de trabajadores.
   */
  async obtenerCategorias(): Promise<Respuesta> {
    const url = `${this.baseUrl}/api/profesionales/categorias`;
    return await lastValueFrom(this.http.get<Respuesta>(url));
  }



  async crearTrabajador(trabajador: Trabajador): Promise<Respuesta> {
      const headers = await this.getAuthHeaders();
      const uidUsario = (await this.authService.getUser())?.uid;
      if (!uidUsario){
        throw new Error('Usuario no autenticado');
      }
  
      return await lastValueFrom(
        this.http.post<Respuesta>(`${this.baseUrl}/api/profesionales/nuevoTrabajador`, trabajador, { headers })
      );
  }

  async editar(trabajador: Trabajador): Promise<Respuesta> {
    const headers = await this.getAuthHeaders();
    const uidUsario = (await this.authService.getUser())?.uid;
    if (!uidUsario){
      throw new Error('Usuario no autenticado');
    }

    return await lastValueFrom(
      this.http.post<Respuesta>(`${this.baseUrl}/api/profesionales/nuevoTrabajador`, trabajador, { headers })
    );
}


  async agregarFavorito(idTrabajador: number): Promise<Respuesta> {
    const headers = await this.getAuthHeaders();
    const uidUsario = (await this.authService.getUser())?.uid;
    if (!uidUsario){
      throw new Error('Usuario no autenticado');
    }

    return await lastValueFrom(
      this.http.post<Respuesta>(`${this.baseUrl}/api/usuario/favoritos`, { idTrabajador }, { headers })
    );
  }   

  async quitarFavorito(idTrabajador: number): Promise<Respuesta> {
    const headers = await this.getAuthHeaders();
    const uidUsario = (await this.authService.getUser())?.uid;
    if (!uidUsario){
      throw new Error('Usuario no autenticado');
    }

    return await lastValueFrom(
      this.http.post<Respuesta>(`${this.baseUrl}/api/usuario/favoritos/quitar`, { idTrabajador }, { headers })
    );
  }   

}
