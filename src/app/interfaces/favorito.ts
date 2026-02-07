export interface Favorito {
  id: number;
  nombre: string;
  calificacion: number;       // de 1 a 5
  distancia: string;    // p.ej. "800 m", "2.1 km"
  categoria: string;    // p.ej. "Gasfitería"
  precio_hora: string;       // p.ej. "$12.000/h"
  avatarUrl?: string;   // opcional, ruta a imagen
}
