import { Categoria } from "./categoria"

export interface Trabajador {
    id_trabajador?: number
    nombre?: string
    descripcion?: string
    precio_hora?: string
    disponibilidad?: string
    ubicacion?: string
    latitud?: number
    longitud?: number
    radio_atencion_km: number
    verificado?: boolean
    activo?: boolean
    nombre_categoria?: string
    categorias: Categoria[]
    calificacion: number
    whatsapp?: string
    instagram?: string
    email?: string
    direccion?: string,
    idCategoria?: number
    esFavorito?: boolean
}
  