import { Redirect } from 'expo-router';
import { useApp } from '../state/useApp';

export default function Entrada() {
  const sesion = useApp((s) => s.sesion);
  const mascota = useApp((s) => s.mascota);

  if (!sesion) return <Redirect href="/acceso" />;
  if (!mascota) return <Redirect href="/configuracion" />;
  return <Redirect href="/inicio" />;
}