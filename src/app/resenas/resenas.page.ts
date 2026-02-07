// reviews.page.ts
import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TrabajadorService } from '../services/trabajador.service';
import { UsuarioService } from '../services/usuario.service';

export interface Resena {
  calificacion?: number;
  comentario?: string;
  nombre_usuario?: string;
  email_usuario?: string;
  foto_usuario?: string;
  fecha_resena?: any;
  // Campos adicionales para funcionalidad de la UI
  helpfulCount?: number;
  isHelpful?: boolean;
  serviceType?: string;
}

interface RatingBreakdown {
  stars: number;
  count: number;
  percentage: number;
}

@Component({
  selector: 'app-reviews',
  templateUrl: './resenas.page.html',
  styleUrls: ['./resenas.page.scss'],
  standalone: false
})
export class ResenasPage implements OnInit {
  overallRating = 0;
  totalReviews = 0;
  activeFilter = 'Todas';
  
  filters = ['Todas', '5 estrellas', '4 estrellas', 'Recientes', 'Más útiles'];
  
  ratingBreakdown: RatingBreakdown[] = [
    { stars: 5, count: 0, percentage: 0 },
    { stars: 4, count: 0, percentage: 0 },
    { stars: 3, count: 0, percentage: 0 },
    { stars: 2, count: 0, percentage: 0 },
    { stars: 1, count: 0, percentage: 0 }
  ];

  reviews: Resena[] = [];

  filteredReviews: Resena[] = [];

  constructor(private navCtrl: NavController, private usuarioService: UsuarioService, private trabajadorService: TrabajadorService) { }

  // Método para cargar reseñas desde un servicio
  async loadReviews() {

    const id_trabajador = (await this.usuarioService.getUserData())?.id_trabajador;
    let resenas: Resena[];
    if (id_trabajador){
      this.trabajadorService.obtenerResenasPorIdTrabajador(id_trabajador).then(res=>{
        console.log('Resp obtener reseñas trabajador: ', res);
        if (res.success){
          resenas = res.data.reseñas;
          console.log(this.reviews);


          this.reviews = resenas.map(resena => ({
            ...resena,
            // Inicializar campos adicionales si no existen
            helpfulCount: resena.helpfulCount || 0,
            isHelpful: resena.isHelpful || false,
            serviceType: resena.serviceType || 'Servicio general'
          }));
          
          this.filteredReviews = [...this.reviews];
          this.calculateRatingStatistics();

        }
      }).catch(err => {
        console.log('Error al obtener reseñas trabajador: ', err);
  
      });
  
    }else{
      console.log('Error al obtener datos de usuario (id_trabajador');
    }
    
   
  }

  ngOnInit() {
    this.loadReviews();
  }

  // Calcular estadísticas basadas en las reseñas reales
  private calculateRatingStatistics() {
    if (this.reviews.length === 0) return;

    // Calcular calificación promedio
    const totalRating = this.reviews.reduce((sum, review) => sum + (review.calificacion || 0), 0);
    this.overallRating = Number((totalRating / this.reviews.length).toFixed(1));
    this.totalReviews = this.reviews.length;

    // Calcular distribución de calificaciones
    const ratingCounts = [0, 0, 0, 0, 0]; // Para 1-5 estrellas
    this.reviews.forEach(review => {
      const rating = review.calificacion || 0;
      if (rating >= 1 && rating <= 5) {
        ratingCounts[rating - 1]++;
      }
    });

    // Actualizar el breakdown con los datos reales
    this.ratingBreakdown = [
      { stars: 5, count: ratingCounts[4], percentage: Math.round((ratingCounts[4] / this.totalReviews) * 100) },
      { stars: 4, count: ratingCounts[3], percentage: Math.round((ratingCounts[3] / this.totalReviews) * 100) },
      { stars: 3, count: ratingCounts[2], percentage: Math.round((ratingCounts[2] / this.totalReviews) * 100) },
      { stars: 2, count: ratingCounts[1], percentage: Math.round((ratingCounts[1] / this.totalReviews) * 100) },
      { stars: 1, count: ratingCounts[0], percentage: Math.round((ratingCounts[0] / this.totalReviews) * 100) }
    ];
  }

  goBack() {
    this.navCtrl.back();
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  getOverallStars(): string {
    return '★'.repeat(5);
  }

  selectFilter(filter: string) {
    this.activeFilter = filter;
    this.filterReviews();
  }

  private filterReviews() {
    switch (this.activeFilter) {
      case '5 estrellas':
        this.filteredReviews = this.reviews.filter(review => review.calificacion === 5);
        break;
      case '4 estrellas':
        this.filteredReviews = this.reviews.filter(review => review.calificacion === 4);
        break;
      case 'Recientes':
        this.filteredReviews = [...this.reviews].sort((a, b) => {
          const dateA = new Date(a.fecha_resena).getTime();
          const dateB = new Date(b.fecha_resena).getTime();
          return dateB - dateA;
        });
        break;
      case 'Más útiles':
        this.filteredReviews = [...this.reviews].sort((a, b) => (b.helpfulCount || 0) - (a.helpfulCount || 0));
        break;
      default:
        this.filteredReviews = [...this.reviews];
    }
  }

  private parseDateString(dateStr: string): number {
    // Esta función ya no es necesaria ya que usamos Date objects
    return new Date(dateStr).getTime();
  }

  toggleHelpful(review: Resena) {
    review.isHelpful = !review.isHelpful;
    if (review.isHelpful) {
      review.helpfulCount = (review.helpfulCount || 0) + 1;
    } else {
      review.helpfulCount = Math.max(0, (review.helpfulCount || 0) - 1);
    }
  }

  // Método para formatear la fecha de manera amigable
  getFormattedDate(fecha: any): string {
    if (!fecha) return '';
    
    const now = new Date();
    const reviewDate = new Date(fecha);
    const diffTime = Math.abs(now.getTime() - reviewDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Hace 1 día';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    if (diffDays < 14) return 'Hace 1 semana';
    if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
    if (diffDays < 60) return 'Hace 1 mes';
    return `Hace ${Math.floor(diffDays / 30)} meses`;
  }

  // Método para obtener avatar por defecto si no hay foto
  getAvatar(resena: Resena): string {
    if (resena.foto_usuario) {
      return resena.foto_usuario;
    }
    // Avatar por defecto basado en el nombre
    const firstLetter = resena.nombre_usuario?.charAt(0).toUpperCase() || '?';
    return firstLetter;
  }
}