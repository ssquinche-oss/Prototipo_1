import { KeyboardTypeOptions, Text, TextInput, View } from 'react-native';
import { colores } from '../constants/tema';

interface Props {
  etiqueta: string;
  valor: string;
  onCambio: (t: string) => void;
  placeholder?: string;
  secreto?: boolean;
  teclado?: KeyboardTypeOptions;
}

export default function Campo({ etiqueta, valor, onCambio, placeholder, secreto, teclado }: Props) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ fontSize: 13, fontWeight: '600', color: colores.textoSec }}>{etiqueta}</Text>
      <TextInput
        value={valor}
        onChangeText={onCambio}
        placeholder={placeholder}
        placeholderTextColor={colores.textoTenue}
        secureTextEntry={secreto}
        keyboardType={teclado}
        autoCapitalize="none"
        style={{
          backgroundColor: colores.campo,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colores.borde,
          paddingHorizontal: 14,
          paddingVertical: 12,
          fontSize: 16,
          color: colores.texto,
        }}
      />
    </View>
  );
}