import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { colores } from '../constants/tema';

export default function Insignia({ alerta, textoNormal = 'Normal', textoAlerta = 'Alerta' }: { alerta: boolean; textoNormal?: string; textoAlerta?: string }) {
  const color = alerta ? colores.alerta : colores.normal;
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: alerta ? colores.alertaSuave : colores.normalSuave,
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
      }}
    >
      <Ionicons name={alerta ? 'alert-circle-outline' : 'checkmark-circle-outline'} size={14} color={color} />
      <Text style={{ color, fontSize: 12, fontWeight: '700' }}>{alerta ? textoAlerta : textoNormal}</Text>
    </View>
  );
}