import { Alert, Platform } from 'react-native';

export function confirmarEliminar(nombre: string, alAceptar: () => void) {
  const mensaje = `¿Seguro que quieres eliminar a ${nombre}?`;

  if (Platform.OS === 'web') {
    if (window.confirm(mensaje)) alAceptar();
    return;
  }

  Alert.alert('Eliminar mascota', mensaje, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: alAceptar },
  ]);
}