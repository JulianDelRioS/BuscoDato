import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  User,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider
} from 'firebase/auth';
import { UsuarioService } from './usuario.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private auth = getAuth();

  constructor(){
  }

  async register(email: string, password: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  async login(email: string, password: string) {
    try {
      await Preferences.remove({ key: 'userData' });
      const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  async logout() {
    await Preferences.clear();
    await signOut(this.auth);
  }

  async getToken(): Promise<string | null> {
    const user = this.auth.currentUser;
    if (user) {
      return await user.getIdToken();
    }
    return null;
  }

  async getUser() {
    await this.auth.authStateReady();
    return this.auth.currentUser;
  }

  // Nuevo método para cambiar contraseña
  async changePassword(currentPassword: string, newPassword: string) {
    try {
      const user = this.auth.currentUser;
      if (!user || !user.email) {
        throw new Error('Usuario no autenticado');
      }

      // Reautenticar usuario con contraseña actual
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);

      // Actualizar contraseña
      await updatePassword(user, newPassword);
      
      return { success: true };
    } catch (error: any) {
      throw error;
    }
  }

  // Método para verificar si el usuario está autenticado
  isAuthenticated(): boolean {
    return this.auth.currentUser !== null;
  }

  // Método para obtener el email del usuario actual
  getCurrentUserEmail(): string | null {
    return this.auth.currentUser?.email || null;
  }

  // Método para reautenticar (útil para operaciones sensibles)
  async reauthenticate(password: string) {
    try {
      const user = this.auth.currentUser;
      if (!user || !user.email) {
        throw new Error('Usuario no autenticado');
      }

      const credential = EmailAuthProvider.credential(user.email, password);
      await reauthenticateWithCredential(user, credential);
      
      return { success: true };
    } catch (error) {
      throw error;
    }
  }


}