import { AuthService } from 'src/app/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { UsuarioService } from '../services/usuario.service';
import { Usuario } from '../interfaces/usuario';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false
})
export class PerfilPage implements OnInit {

  user = {
    name: 'Usuario prueba',
    email: 'miguel.rojas@gmail.com',
    avatar: '👤',
    stats: {
      services: 12,
      rating: 4.8,
      favorites: 6
    }
  };

  perfilUsuario: Usuario | undefined;

  notificationsEnabled = true;
  language = 'Español';
  loading: boolean = true;

  constructor(private auth: AuthService, private usuarioService: UsuarioService, private router: Router) { }

  async ngOnInit() {

   

    /*
    this.user.email = this.auth.getUser()?.email || this.user.email;
    this.usuarioService.obtenerPerfil().then(res => {
      console.log('respuesta servicio perfil de usuario:', res);


      if (res.success){
        this.perfilUsuario = res.data;
        if (this.perfilUsuario)
          this.usuarioService.setUserData(this.perfilUsuario);
        console.log('Datos del usuario:', this.perfilUsuario);

      }

    }).catch(err => {
      console.error('Error al obtener el perfil:', err);

    }).finally(() => {
      this.loading = false;

    })
      */
  }

  async ionViewWillEnter(){
    this.perfilUsuario = await this.usuarioService.getUserData();
    const userA = await this.auth.getUser();


      const resp = await this.usuarioService.obtenerPerfil();

          if (resp.success){
            const userData = resp.data;
            userData.email = userA?.email;
            this.perfilUsuario = userData;
            // Guardar en Preferences
            await Preferences.set({
              key: 'userData',
              value: JSON.stringify(userData),
            });
            this.usuarioService.setUserData(userData);
            console.log('Datos de usuario cargados y guardados:', userData);
          }
  }

  editProfile() {
    console.log('Editar perfil');
    this.navigateTo('editar-perfil')
  }

  navigateTo(page: string) {
    console.log(`Navegando a ${page}`);

    this.router.navigate([page]);
    

    // Aquí iría la navegación a las diferentes secciones
  }

  toggleWorkerProfile() {
    console.log('Cambiar a perfil de trabajador');
    // Lógica para cambiar entre perfiles

    this.navigateTo('nuevo-perfil/paso1');
  }

  editarPerfilTrabajador(){
    this.navigateTo('editar-perfil');

  }

  logout() {
    console.log('Cerrar sesión');
    this.auth.logout();
    window.location.reload();
    // Lógica para cerrar sesión
  }

  toggleNotifications() {
    this.notificationsEnabled = !this.notificationsEnabled;
    console.log(`Notificaciones ${this.notificationsEnabled ? 'activadas' : 'desactivadas'}`);
  }

}
