import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Respuesta } from '../interfaces/respuesta';
import { lastValueFrom, Observable, of } from 'rxjs';
import { Favorito } from '../interfaces/favorito';
import { AuthService } from './auth.service';
import { Trabajador } from '../interfaces/trabajador';

@Injectable({ providedIn: 'root' })
export class FavoriteService {
  /*// Arrays en duro temporales
  private favs: Favorito[] = [
    {
      id: 1,
      nombre: 'Manuel Sánchez',
      calificacion: 4.9,
      distancia: '500 m',
      categoria: 'Gasfitería',
      precio_hora: '$10.000/h',
      avatarUrl: 'man'
    },
    {
      id: 2,
      nombre: 'Patricia Gómez',
      calificacion: 4.8,
      distancia: '3.2 km',
      categoria: 'Limpieza',
      precio_hora: '$25.000/h',
      avatarUrl: 'women'
    },
    {
      id: 3,
      nombre: 'Luis Morales',
      calificacion: 4.0,
      distancia: '2.1 km',
      categoria: 'Electricidad',
      precio_hora: '$15.000/h'
      // sin avatarUrl usa default
    }
    // … más datos de ser necesario
  ];*/

  private baseUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

    //Construye los headers con el token de autenticación.

  private async getAuthHeaders(): Promise<HttpHeaders> {
    const token = await this.authService.getToken();
    if (!token) {
      throw new Error('Usuario no autenticado');
    }
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  /**
   * Llama al endpoint que recoge todos los TRABAJADOR favoritos
   * para un usuario dado (por firebase_uid_usuario).
   * Ejemplo de ruta en backend: GET /api/favoritos/{firebaseUid}
   */
  async obtenerFavoritosPorUid(): Promise<Respuesta> {
      const headers = await this.getAuthHeaders();
      const url = `${this.baseUrl}/api/usuario/favoritos`;
      return await lastValueFrom(this.http.get<Respuesta>(url, { headers }));
  }




  /*getAll(): Observable<Favorito[]> {
    return of(this.favs);
  }

  getById(id: number): Observable<Favorito|undefined> {
    return of(this.favs.find(w => w.id === id));
  }*/
}
