import { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores } from '../constants/tema';

interface Props {
  titulo?: string;
  subtitulo?: string;
  children: ReactNode;
}

export default function Pantalla({ titulo, subtitulo, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colores.fondo }}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingHorizontal: 20, paddingBottom: 140, gap: 12 }}
      keyboardShouldPersistTaps="handled"
    >
      {titulo ? (
        <View style={{ marginBottom: 4 }}>
          <Text style={{ fontSize: 26, fontWeight: '700', color: colores.texto }}>{titulo}</Text>
          {subtitulo ? <Text style={{ fontSize: 14, color: colores.textoSec, marginTop: 2 }}>{subtitulo}</Text> : null}
        </View>
      ) : null}
      {children}
    </ScrollView>
  );
}