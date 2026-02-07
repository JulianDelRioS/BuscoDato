import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Respuesta } from '../interfaces/respuesta';
import { Resena } from '../resenas/resenas.page';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ResenaService {
  private baseUrl = environment.apiUrl; // Cambia esto por la URL de tu backend

  constructor(
    private http: HttpClient, 
    private authService: AuthService
  ) {}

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

    async crearResena(idTrabajador:number, calificacion:number, comentario:string): Promise<Respuesta> {
        const headers = await this.getAuthHeaders();
        const uidUsario = (await this.authService.getUser())?.uid;
        if (!uidUsario){
          throw new Error('Usuario no autenticado');
        }
    
        return await lastValueFrom(
          this.http.post<Respuesta>(`${this.baseUrl}/api/calificacion/${idTrabajador}/calificacion`, {calificacion,comentario}, { headers })
        );
    }
}