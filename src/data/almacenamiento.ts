import AsyncStorage from '@react-native-async-storage/async-storage';
import { Mascota } from '../tipos';

export interface Sesion { nombre: string; correo: string }
export interface Ajustes { umbral: number; notificaciones: boolean }

const K = {
  sesion: 'sesion',
  mascota: 'mascota', // Clave antigua (se mantiene para migración automática)
  mascotas: 'mascotas',
  mascotaActivaId: 'mascotaActivaId',
  ajustes: 'ajustes',
};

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

export const guardarMascotas = (lista: Mascota[]) => guardar(K.mascotas, lista);
export const guardarMascotaActivaId = (id: string | null) =>
  id ? guardar(K.mascotaActivaId, id) : AsyncStorage.removeItem(K.mascotaActivaId);

export const leerMascotasYActiva = async (): Promise<{ mascotas: Mascota[]; activaId: string | null }> => {
  const [lista, activaId, antigua] = await Promise.all([
    leer<Mascota[]>(K.mascotas),
    leer<string>(K.mascotaActivaId),
    leer<Omit<Mascota, 'id'>>(K.mascota),
  ]);

  let mascotas = lista ?? [];

  // Si ya tenías una mascota guardada con el formato anterior, la migra automáticamente
  if (mascotas.length === 0 && antigua) {
    const migrada: Mascota = { id: Date.now().toString(), ...antigua };
    mascotas = [migrada];
    await guardarMascotas(mascotas);
    await guardarMascotaActivaId(migrada.id);
    await AsyncStorage.removeItem(K.mascota);
    return { mascotas, activaId: migrada.id };
  }

  const idValido = activaId && mascotas.some((m) => m.id === activaId)
    ? activaId
    : mascotas[0]?.id ?? null;

  return { mascotas, activaId: idValido };
};

export const leerAjustes = () => leer<Ajustes>(K.ajustes);
export const guardarAjustes = (a: Ajustes) => guardar(K.ajustes, a);