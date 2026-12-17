export type Escenario = 'normal' | 'fiebre' | 'agitacion' | 'sinConexion';
export type TipoAlerta = 'fiebre' | 'agitacion' | 'conexion';

export interface Lectura {
  id: number;
  fecha: string;
  temperatura: number;
  actividad: string;
  alerta: number;
}

export interface Alerta {
  id: number;
  fecha: string;
  tipo: TipoAlerta;
  motivo: string;
}

export interface Mascota {
  id: string;
  nombre: string;
  especie: string; // 'Perro' | 'Gato' o texto personalizado (ej. 'Mapache')
  edad: string;
  codigo: string;
  foto?: string;
}