import { TrabajadorService } from './../services/trabajador.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Categoria } from '../interfaces/categoria';

@Component({
  selector: 'app-inicio',
  templateUrl: 'inicio.page.html',
  styleUrls: ['inicio.page.scss'],
  standalone: false,
})
export class InicioPage implements OnInit {


  categorias: Categoria[] = [];

  recentProviders = [
    { 
      name: 'Ana López', 
      rating: 4.5, 
      distance: '800m', 
      service: 'Limpieza',
      icon: 'brush'
    },
    { 
      name: 'Carlos Rodríguez', 
      rating: 5.0, 
      distance: '1.2km', 
      service: 'Jardinería',
      icon: 'leaf'
    }
  ];
  

  constructor(private router: Router, private trabajadorService: TrabajadorService) {}


  ngOnInit(): void {
      
    this.trabajadorService.obtenerCategorias().then(res=>{
      console.log('Respuesta obtenerCatergorias: ', res);

      
      if (res.success){
        this.categorias = res.data;
      }else{
        console.log('Ha ocurrido un error: ', res.message);
      }
      
    }).catch(error=>{
      console.log('Ha ocurrido un error al obtener las categorías: ', error);
    });


  }

  navigate(categoria: Categoria){
    this.router.navigate(['/workers-list', categoria.id_categoria, categoria.nombre ]);
  }

}
