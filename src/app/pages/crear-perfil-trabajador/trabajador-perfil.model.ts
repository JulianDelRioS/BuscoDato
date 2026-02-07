export interface WorkerProfile {
    // Información básica
    fullName: string;
    phone: string;
    profilePhoto?: string;
    personalDescription: string;
    email:string;
    
    // Categoría y servicios
    category: string;
    specificServices: string;
    
    // Precio y disponibilidad
    hourlyRate: number;
    workZone: string;
    serviceRadius: number;
    workSchedule: {
      from: string;
      to: string;
    };
    availableDays: string;
  }
  
  export interface Category {
    id: string;
    name: string;
    icon: string;
  }
  
  export const CATEGORIES: Category[] = [
    { id: 'gasfiteria', name: 'Gasfitería', icon: '🔧' },
    { id: 'electricidad', name: 'Electricidad', icon: '🔌' },
    { id: 'limpieza', name: 'Limpieza', icon: '🧹' },
    { id: 'jardineria', name: 'Jardinería', icon: '🌱' },
    { id: 'paseo-perros', name: 'Paseo de perros', icon: '🐕' },
    { id: 'reparaciones', name: 'Reparaciones', icon: '🏠' }
  ];