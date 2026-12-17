import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { View } from 'react-native';
import { colores } from '../constants/tema';
import { uriFoto } from '../data/fotos';

export default function FotoMascota({ foto, tamano = 52 }: { foto?: string; tamano?: number }) {
  const uri = uriFoto(foto);
  const forma = { width: tamano, height: tamano, borderRadius: tamano / 2 };

  if (uri) return <Image source={{ uri }} style={forma} contentFit="cover" />;

  return (
    <View style={[forma, { backgroundColor: colores.primarioSuave, alignItems: 'center', justifyContent: 'center' }]}>
      <Ionicons name="paw-outline" size={tamano / 2} color={colores.primario} />
    </View>
  );
}