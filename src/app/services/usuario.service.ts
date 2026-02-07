import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { getAuth } from 'firebase/auth';
import { lastValueFrom } from 'rxjs';
import { AuthService } from './auth.service';
import { environment } from 'src/environments/environment';
import { Usuario } from '../interfaces/usuario';
import { Respuesta } from '../interfaces/respuesta';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private baseUrl = environment.apiUrl; // Reemplaza con tu backend real

  private userData: Usuario | undefined;

  constructor(private http: HttpClient, private authService: AuthService) {}


  private async getAuthHeaders(): Promise<HttpHeaders> {
    const token = await this.authService.getToken();
    if (!token) throw new Error('Usuario no autenticado');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }


  async obtenerPerfil(): Promise<Respuesta> {

    const idToken = await this.authService.getToken();
    if (!idToken) {
      throw new Error('Usuario no autenticado');
    }
    const headers = await this.getAuthHeaders();

    const url = `${this.baseUrl}/api/usuario/perfil`;

    // Convierte observable a promesa con lastValueFrom (opcional si prefieres usar async/await)
    return await lastValueFrom(this.http.get<Respuesta>(url, { headers }));
  }


  async crearUsuario(usuario: Usuario): Promise<any> {
    const headers = await this.getAuthHeaders();
    const uidUsario = (await this.authService.getUser())?.uid;
    if (!uidUsario){
      throw new Error('Usuario no autenticado');
    }

    usuario.email = (await this.authService.getUser())?.email || undefined;
    return await lastValueFrom(
      this.http.post(`${this.baseUrl}/api/usuario`, usuario, { headers })
    );
  }

  async actualizarUsuario(usuario: Usuario): Promise<any> {
    const headers = await this.getAuthHeaders();
    const uidUsario = (await this.authService.getUser())?.uid;
    if (!uidUsario){
      throw new Error('Usuario no autenticado');
    }

    return await lastValueFrom(
      this.http.patch(`${this.baseUrl}/api/usuario/perfil`, usuario, { headers })
    );
  }

  async getUserData(){
    if (!this.userData){
      const { value } = await Preferences.get({ key: 'userData' });
      if (value)
        this.userData = JSON.parse(value);

    }
    return this.userData;

  }

  setUserData(user: Usuario | undefined){
    this.userData = user;
  }


}
