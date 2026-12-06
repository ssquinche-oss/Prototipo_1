import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colores } from '../constants/tema';
import { useApp } from '../state/useApp';

export default function Raiz() {
  const listo = useApp((s) => s.listo);
  const iniciar = useApp((s) => s.iniciar);

  useEffect(() => {
    void iniciar();
  }, [iniciar]);

  if (!listo) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colores.fondo }}>
        <ActivityIndicator color={colores.primario} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colores.fondo } }} />
    </>
  );
}