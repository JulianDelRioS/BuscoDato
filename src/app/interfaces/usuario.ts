export interface Usuario {
    firebase_uid?: string;
    direccion?: string;
    email?: string;
    fecha_registro?: string; // o Date, dependiendo de cómo lo uses
    foto_perfil?: string;
    latitud?: number;
    longitud?: number;
    nombre?: string;
    telefono?: string;
    id_trabajador?: number;
  }
