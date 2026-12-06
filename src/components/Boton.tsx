import { Pressable, Text } from 'react-native';
import { colores } from '../constants/tema';

interface Props {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'suave' | 'peligro';
}

export default function Boton({ titulo, onPress, variante = 'primario' }: Props) {
  const fondo = variante === 'primario' ? colores.primario : variante === 'peligro' ? colores.alertaSuave : colores.primarioSuave;
  const texto = variante === 'primario' ? '#FFFFFF' : variante === 'peligro' ? colores.alerta : colores.primario;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: fondo,
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: 'center',
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text style={{ color: texto, fontSize: 16, fontWeight: '600' }}>{titulo}</Text>
    </Pressable>
  );
}