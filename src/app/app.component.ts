import { AuthService } from 'src/app/services/auth.service';
import { Component, OnInit } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { UsuarioService } from './services/usuario.service';
import { Platform } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  constructor(private authService: AuthService, private usuarioService: UsuarioService, private platform: Platform) {}


  async ngOnInit() {

    document.body.classList.remove('dark');


    const user = await this.authService.getUser();

    if (user) {
      const { value } = await Preferences.get({ key: 'userData' });


        // Llamar a tu backend para obtener los datos del usuario
        try {
          const resp = await this.usuarioService.obtenerPerfil();

          if (resp.success){
            const userData = resp.data;
            userData.email = user.email;
            // Guardar en Preferences
            await Preferences.set({
              key: 'userData',
              value: JSON.stringify(userData),
            });
            this.usuarioService.setUserData(userData);
            console.log('Datos de usuario cargados y guardados:', userData);

          }else{
            console.log('Error al obtener usuario: ', resp);
          }



        } catch (error) {
          console.error('Error al obtener los datos del usuario:', error);

        }
    } else {
      console.log('Usuario no autenticado');
    }
  }
  
  
}
