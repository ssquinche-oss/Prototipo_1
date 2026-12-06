import AsyncStorage from '@react-native-async-storage/async-storage';
import { Mascota } from '../tipos';

export interface Sesion { nombre: string; correo: string }
export interface Ajustes { umbral: number; notificaciones: boolean }

const K = { sesion: 'sesion', mascota: 'mascota', ajustes: 'ajustes' };

async function leer<T>(clave: string): Promise<T | null> {
  const v = await AsyncStorage.getItem(clave);
  return v ? (JSON.parse(v) as T) : null;
}

async function guardar(clave: string, valor: unknown) {
  await AsyncStorage.setItem(clave, JSON.stringify(valor));
}

export const leerSesion = () => leer<Sesion>(K.sesion);
export const guardarSesion = (s: Sesion) => guardar(K.sesion, s);
export const borrarSesion = () => AsyncStorage.removeItem(K.sesion);

export const leerMascota = () => leer<Mascota>(K.mascota);
export const guardarMascota = (m: Mascota) => guardar(K.mascota, m);

export const leerAjustes = () => leer<Ajustes>(K.ajustes);
export const guardarAjustes = (a: Ajustes) => guardar(K.ajustes, a);