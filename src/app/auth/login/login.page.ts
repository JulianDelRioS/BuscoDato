import { UsuarioService } from './../../services/usuario.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {

  loginForm: FormGroup;

  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private fb: FormBuilder, private router: Router, private usuarioService: UsuarioService) { 
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {
  }

  async login() {
    if (this.loginForm.invalid)
      return;

    this.isLoading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.value;

    try {
      const user = await this.authService.login(email, password);
      console.log('user: ', user);
      console.log('idToken: ', user.getIdToken());
      this.router.navigateByUrl('/tabs/inicio', { replaceUrl: true }); // Reemplaza el historial
    }  catch (error: any) {
      this.errorMessage = this.getErrorMessage(error.code);
    } finally {
      this.isLoading = false;
    }
  }


  getErrorMessage(errorCode: string): string {
    const errorMessages: Record<string, string> = {
      'auth/invalid-email': 'El correo es inválido.',
      'auth/user-not-found': 'No existe una cuenta con este correo.',
      'auth/invalid-credential': 'Credenciales incorrectas.',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.'
    };
    return errorMessages[errorCode] || 'Ocurrió un error. Inténtalo de nuevo.';
  }

}
