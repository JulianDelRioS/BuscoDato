import { UtilsService } from './../../services/utils.service';
import { UsuarioService } from './../../services/usuario.service';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Usuario } from 'src/app/interfaces/usuario';
import { AuthService } from 'src/app/services/auth.service';

import { contrasenasCoincidenValidator } from 'src/app/validators/contrasenas-coinciden.validator';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage implements OnInit {

  registerForm: FormGroup;

  errorMessage: string = '';
  isLoading: boolean = false;
  suggestions: any[] = [];


  constructor(private authService: AuthService, private fb: FormBuilder, private router: Router, private http: HttpClient, private usuarioService: UsuarioService, private utils: UtilsService) {
    this.registerForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
      telefono: ['', ],
      direccion: ['', ],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    },
    {validators: contrasenasCoincidenValidator('password', 'confirmPassword')}
  );
  }

  ngOnInit() {
  }

  async register() {

    if (this.registerForm.invalid)
      return;

    this.isLoading = true;
    this.errorMessage = '';


    const { nombre, email, password, telefono, direccion } = this.registerForm.value;
    const body: Usuario = { nombre, email, telefono, direccion };

    try {
      // REGISTRO EN FIREBASE
      const user = await this.authService.register(email, password);
      const firebase_uid = user.uid;
      body.firebase_uid = firebase_uid;



      // REGISTRO DATOS DE USUARIO

      this.usuarioService.crearUsuario(body).then(res=>{
      }).catch(err => {

      }).finally(()=>{

      })



      this.router.navigateByUrl('/tabs/inicio', { replaceUrl: true }); // Reemplaza el historial
    }  catch (error: any) {
      this.errorMessage = this.getErrorMessage(error.code);
      this.utils.showErrorToast(this.errorMessage)
    } finally {
      this.isLoading = false;
    }

  }

  getErrorMessage(errorCode: string): string {
    const errorMessages: Record<string, string> = {
      'auth/invalid-email': 'El correo es inválido.',
      'auth/user-not-found': 'No existe una cuenta con este correo.',
      'auth/invalid-credential': 'Email y/o contraseña incorrectos.',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
      'auth/email-already-in-use': 'El email ingresado ya se encuentra registrado.'
    };
    return errorMessages[errorCode] || 'Ocurrió un error. Inténtalo de nuevo.';
  }

  onSearchChange(event: any){
    const query = event.detail.value;
    if (query && query.length > 2) {
      this.http.get(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json`, {
        params: {
          access_token: environment.MAPBOX_TOKEN,
          autocomplete: 'true',
          limit: '5',
          proximity: [-70.6693, -33.4489]

        }
      }).subscribe((res: any) => {
        this.suggestions = res.features;
      });
    } else {
      this.suggestions = [];
    }
  }

  selectSuggestion(suggestion: any) {
    console.log(suggestion);
    this.registerForm.controls['direccion'].setValue(suggestion.place_name);
    this.suggestions = [];
  }

  closeSuggestions(){
    this.suggestions = [];
  }

  volver(){
    this.router.navigateByUrl('/auth/login', { replaceUrl: true }); // Reemplaza el historial
  }

}
