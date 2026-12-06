import { ReactNode } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { colores, radio } from '../constants/tema';

export default function Tarjeta({ children, estilo }: { children: ReactNode; estilo?: StyleProp<ViewStyle> }) {
  return (
    <View
      style={[
        { backgroundColor: colores.tarjeta, borderRadius: radio, borderWidth: 1, borderColor: colores.borde, padding: 16 },
        estilo,
      ]}
    >
      {children}
    </View>
  );
}