import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

const CARPETA = 'fotos-mascotas';

// En web se guarda la imagen como data URI; en el celular, solo el nombre del archivo.
const esDataUri = (foto: string) => foto.startsWith('data:');

export function uriFoto(foto?: string) {
  if (!foto) return null;
  if (esDataUri(foto) || foto.includes('://')) return foto;
  return new File(Paths.document, CARPETA, foto).uri;
}

/** Abre la galería o la cámara. Devuelve null si se cancela. */
export async function elegirFoto(origen: 'galeria' | 'camara'): Promise<string | null> {
  const opciones: ImagePicker.ImagePickerOptions = {
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.5,
    base64: Platform.OS === 'web',
  };

  if (origen === 'camara') {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) throw new Error('Permite el acceso a la cámara para tomar la foto.');
  }

  const resultado =
    origen === 'camara'
      ? await ImagePicker.launchCameraAsync(opciones)
      : await ImagePicker.launchImageLibraryAsync(opciones);

  if (resultado.canceled) return null;
  const img = resultado.assets[0];
  return img.base64 ? `data:${img.mimeType ?? 'image/jpeg'};base64,${img.base64}` : img.uri;
}

/** Copia la imagen temporal a una carpeta permanente de la app. */
export async function guardarFoto(uri: string): Promise<string> {
  if (Platform.OS === 'web') return uri;

  const carpeta = new Directory(Paths.document, CARPETA);
  carpeta.create({ idempotent: true, intermediates: true });

  const origen = new File(uri);
  const nombre = `${Date.now()}${origen.extension || '.jpg'}`;
  await origen.copy(new File(carpeta, nombre));
  return nombre;
}

export function borrarFoto(foto?: string) {
  if (!foto || Platform.OS === 'web' || esDataUri(foto)) return;
  const archivo = new File(Paths.document, CARPETA, foto);
  if (archivo.exists) archivo.delete();
}