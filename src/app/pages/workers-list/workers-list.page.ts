import { UtilsService } from './../../services/utils.service';
import { TrabajadorService } from './../../services/trabajador.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { Trabajador } from 'src/app/interfaces/trabajador';

@Component({
  selector: 'app-workers-list',
  templateUrl: './workers-list.page.html',
  styleUrls: ['./workers-list.page.scss'],
  standalone: false
})
export class WorkersListPage implements OnInit {

  idCategory: number = -1;
  nombreCategoria: string = '';
  activeFilter: string = 'Todos';
  trabajadores: Trabajador[] = [];

  providers = [
    {
      name: 'Manuel Sánchez',
      rating: 4.9,
      distance: '500m',
      price: '$35/h',
      avatar: 'man'
    },
    {
      name: 'Roberto Díaz',
      rating: 4.2,
      distance: '1.5km',
      price: '$28/h',
      avatar: 'man'
    },
    {
      name: 'Luis Morales',
      rating: 4.0,
      distance: '2.1km',
      price: '$30/h',
      avatar: 'man'
    },
    {
      name: 'Patricia Gómez',
      rating: 4.8,
      distance: '3.2km',
      price: '$40/h',
      avatar: 'woman'
    },
    {
      name: 'Javier Ruiz',
      rating: 3.5,
      distance: '3.8km',
      price: '$25/h',
      avatar: 'man'
    },

  ];

  filters = ['Todos', 'Cercanos', 'Mejor valorados'];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private trabajadorService: TrabajadorService,
    private utilsService: UtilsService
  ) { }

  ngOnInit() {
     this.route.params.subscribe(params => {
        this.nombreCategoria = params['nombreCategoria'];
        this.idCategory = params['idCategoria'];
        this.utilsService.showLoading('Cargando trabajadores..');
        this.trabajadorService.obtenerTrabajadoresPorCategoria(this.idCategory).then(res=>{
          console.log(res);

          if (res.success && res.data && res.data.length > 0){
            this.trabajadores = res.data;
            console.log(this.trabajadores);
          }

        }).catch(error=>{
          console.log('Ha ocurrido un error al obtener trabajadores: ', error);
          this.utilsService.showErrorToast('Ha ocurrido un error al obtener los trabajadores');
        }).finally(()=>{
          this.utilsService.hideLoading();
        });
     });
  }


  setFilter(filter: string) {
    this.activeFilter = filter;


    /*
    // Aquí implementaríamos la lógica real de filtrado
    if (filter === 'Cercanos') {
      this.providers.sort((a, b) => {
        return this.parseDistance(a.distance) - this.parseDistance(b.distance);
      });
    } else if (filter === 'Mejor valorados') {
      this.providers.sort((a, b) => {
        return b.rating - a.rating;
      });
    }

    */
  }

  parseDistance(distance: string): number {
    // Convierte "500m" o "1.5km" a un número en metros
    if (distance.includes('km')) {
      return parseFloat(distance.replace('km', '')) * 1000;
    } else {
      return parseFloat(distance.replace('m', ''));
    }
  }

  goBack() {
    this.navCtrl.back();
  }

  navigate(idTrabajador: number | undefined){
    this.router.navigate(['/worker', idTrabajador]);
  }
}
