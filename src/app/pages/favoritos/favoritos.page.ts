import { UtilsService } from './../../services/utils.service';
import { AuthModule } from './../../auth/auth.module';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FavoriteService } from '../../services/favorite.service';
import { AuthService } from 'src/app/services/auth.service';
import { NavController } from '@ionic/angular';
import { Trabajador } from 'src/app/interfaces/trabajador';
import { Favorito } from 'src/app/interfaces/favorito';


@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  standalone: false
})
export class FavoritosPage implements OnInit {
  trabajadores: Trabajador[] = [];

  constructor(
    private favSvc: FavoriteService,
    private router: Router,
    private auth:AuthService,
    private navCtrl: NavController,
    private utilsService: UtilsService
  ) { }

  async ngOnInit() {
    //this.favSvc.getAll().subscribe(ws => this.favoritos = ws);
    const uidUsuario = (await this.auth.getUser())?.uid
    if (uidUsuario)
      this.utilsService.showLoading('Cargando favoritos..');
      this.favSvc.obtenerFavoritosPorUid().then(res=>{
        console.log('respuesta getfavoritos: ', res)
        if (res.success){
          this.trabajadores=res.data
          /*for (const favorito of favoritos){
            console.log(favorito.descripcion);
          }*/
        }
      }).catch(err => {
        console.log('Error al obtener favoritos: ', err);
        this.utilsService.hideLoading();
      }).finally(()=>{
        this.utilsService.hideLoading();
      })


  }

    navigate(idTrabajador: number | undefined){
    this.router.navigate(['/worker', idTrabajador]);
  }

    goBack() {
    this.navCtrl.back();
  }

}
