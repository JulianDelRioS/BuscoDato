import { UtilsService } from './../../services/utils.service';
import { TrabajadorService } from './../../services/trabajador.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { Resena } from 'src/app/interfaces/resena';
import { Trabajador } from 'src/app/interfaces/trabajador';

@Component({
  selector: 'app-worker',
  templateUrl: './worker.page.html',
  styleUrls: ['./worker.page.scss'],
  standalone: false
})
export class WorkerPage implements OnInit {

  trabajador: Trabajador | undefined;
  resenas: Resena[] = [];

  isFavorite: boolean = false;



  worker = {
    id: 1,
    name: 'Manuel Sánchez',
    avatar: '👨',
    rating: 4.9,
    reviewCount: 124,
    category: 'Gasfitería',
    description: 'Gasfitero profesional con más de 15 años de experiencia. Especializado en reparaciones, instalaciones y mantenimiento de sistemas de agua y desagüe. Trabajo con rapidez y calidad garantizada.',
    pricePerHour: 10000,
    availability: 'Lunes a Sábado: 8:00 - 18:00',
    location: 'Atiende en un radio de 5km desde San Miguel',
    whatsapp: '+56 9 1234 5678',
    email: 'manuel.sanchez@email.com',
    comments: [
      {
        id: 1,
        author: 'Laura Torres',
        date: 'Hace 2 días',
        rating: 5,
        text: 'Excelente trabajo. Llegó puntual y resolvió el problema de la cañería rápidamente. Muy recomendado.'
      },
      {
        id: 2,
        author: 'Jorge Mendoza',
        date: 'Hace 1 semana',
        rating: 4,
        text: 'Buen servicio, aunque tardó un poco más de lo esperado. El trabajo quedó bien hecho.'
      },
      {
        id: 3,
        author: 'María Calderón',
        date: 'Hace 2 semanas',
        rating: 5,
        text: 'Arregló una fuga que otros no pudieron solucionar. Muy profesional y a un precio justo.'
      }
    ]
  };

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private trabajadorService: TrabajadorService,
    private utilsService: UtilsService,
    private router: Router
  ) {
  }

  ngOnInit() {

    const idTrabajador = this.route.snapshot.paramMap.get('id');
    let idTrabajadorNumber = 0;
    if (idTrabajador){
      idTrabajadorNumber = Number(idTrabajador);
    }
    console.log('Trabajador ID:', idTrabajador);
    this.utilsService.showLoading('Cargando perfil..')
    this.trabajadorService.obtenerTrabajadorPorId(idTrabajadorNumber).then(res=>{
      console.log('Resp obtener trabajador: ', res);
      if (res.success){
        this.trabajador = res.data;
        if (this.trabajador?.esFavorito !== undefined)
          this.isFavorite = this.trabajador.esFavorito;
      }
    }).catch(err => {
      console.log('Error al obtener trabajador: ', err);
      this.utilsService.showErrorToast('Ha ocurrido un error al obtener la información del trabajador');
    }).finally(()=> {
      this.utilsService.hideLoading();
    });

    this.trabajadorService.obtenerResenasPorIdTrabajador(idTrabajadorNumber).then(res=>{
      console.log('Resp obtener reseñas trabajador: ', res);
      if (res.success){
        this.resenas = res.data.reseñas;
        console.log(this.resenas);
      }
    }).catch(err => {
      console.log('Error al obtener reseñas trabajador: ', err);

    });

  }

  goBack() {
    this.navCtrl.back();
  }

  getRatingStars(rating: number | undefined): string {
    if (!rating)
      return '☆☆☆☆☆';

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '★'.repeat(fullStars);

    if (hasHalfStar) {
      stars += '☆';
    }

    const emptyStars = 5 - Math.ceil(rating);
    stars += '☆'.repeat(emptyStars);

    return stars;
  }

  openWhatsApp() {
    const message = encodeURIComponent(`Hola ${this.trabajador?.nombre }, me interesa contratar tus servicios de ${this.trabajador?.categorias[0].nombre?.toLowerCase()}.`);
    const whatsappUrl = `https://wa.me/${this.trabajador?.whatsapp?.replace(/\s/g, '')}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  }

  sendEmail() {
    const subject = encodeURIComponent(`Consulta sobre servicios de ${this.worker.category}`);
    const body = encodeURIComponent(`Hola ${this.worker.name},\n\nMe interesa contratar tus servicios. ¿Podrías darme más información?\n\nSaludos`);
    const emailUrl = `mailto:${this.worker.email}?subject=${subject}&body=${body}`;
    window.open(emailUrl, '_blank');
  }

  leaveReview() {
    this.router.navigate(['/resena', this.trabajador?.id_trabajador]);
    console.log('Abrir formulario de reseña');
  }

  formatPrice(price: string): string {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(Number(price));
  }


  toggleFavorite(idTrabajador: number | undefined) {
    if (idTrabajador){

      if (this.trabajador && this.trabajador.esFavorito !== undefined){

        if (this.isFavorite){
          this.trabajadorService.quitarFavorito(idTrabajador).then(resp => {
            console.log('Resp quitar favorito: ', resp);
            if (resp.success) {
              this.isFavorite = false;
            }else{
              this.utilsService.showErrorToast('Ha ocurrido un error al quitar favorito.');
            }
          }).catch(error => {
            this.utilsService.showErrorToast('Ha ocurrido un error al quitar favorito.');
            console.log('Error al quitar favorito: ', error);
          })
        }else{

          this.trabajadorService.agregarFavorito(idTrabajador).then(resp => {
            console.log('Resp agregar favorito: ', resp);
            if (resp.success) {
              this.isFavorite = true;
            }else{
              this.utilsService.showErrorToast('Ha ocurrido un error al agregar favorito.');
            }
          }).catch(error => {
            this.utilsService.showErrorToast('Ha ocurrido un error al agregar favorito.');
            console.log('Error al agregar favorito: ', error);
          });

        }
      }
    }
  }

}
