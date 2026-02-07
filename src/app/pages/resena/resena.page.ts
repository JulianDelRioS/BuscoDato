import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResenaService } from '../../services/resena.service'; // Cambiado a ResenaService
import { TrabajadorService } from 'src/app/services/trabajador.service';
import { Trabajador } from 'src/app/interfaces/trabajador';

@Component({
  selector: 'app-resena',
  templateUrl: './resena.page.html',
  styleUrls: ['./resena.page.scss'],
  standalone: false
})
export class ResenaPage implements OnInit {

  selectedRating: number = 0;
  stars = [1, 2, 3, 4, 5];
  ratingText = [
    'Muy malo',
    'Malo',
    'Regular',
    'Muy bueno',
    'Excelente'
  ];

  trabajador: Trabajador | undefined;
  
  categoria: string = '';

  comentario: string = '';
  profesionalId = 'ID_DEL_PROFESIONAL'; // Asigna el ID real
  userToken = 'TOKEN_DEL_USUARIO'; // Asigna el token real
  idTrabajador: string | null = null;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private resenaService: ResenaService, // Cambiado a ResenaService,
    private trabajadorService: TrabajadorService
  ) {}

  ngOnInit() {
    
     this.idTrabajador = this.route.snapshot.paramMap.get('id');

     this.trabajadorService.obtenerTrabajadorPorId(Number(this.idTrabajador)).then(res=>{
      console.log('Resp obtener trabajador: ', res);
      if (res.success){
        this.trabajador = res.data;
        this.categoria = this.trabajador?.categorias[0].nombre ? this.trabajador?.categorias[0].nombre : '';
      }
    }).catch(err => {
      console.log('Error al obtener trabajador: ', err);

    });
  }

  setRating(rating: number) {
    this.selectedRating = rating;
  }

  enviarResena() {
    const data = {
      calificacion: this.selectedRating,
      comentario: this.comentario
    };
    console.log('Enviando reseña:', data);
    if (!this.idTrabajador) {
      console.error('ID del trabajador no encontrado');
      return;
    }
    
    this.resenaService.crearResena(Number(this.idTrabajador), this.selectedRating, this.comentario)
      .then(response => {
        console.log('Respuesta del servidor:', response);
        // Aquí puedes manejar la respuesta, por ejemplo, mostrar un mensaje de éxito
        this.router.navigate(['/resena-lista']);
      })
      .catch(error => {
        console.error('Error al enviar la reseña:', error);
        // Aquí puedes manejar el error, por ejemplo, mostrar un mensaje de error
      });
  }
}
