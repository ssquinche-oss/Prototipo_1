import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { ColorValue } from 'react-native';
import { ComponentProps } from 'react';
import Banner from '../../components/Banner';
import BotonSimular from '../../components/BotonSimular';
import { colores } from '../../constants/tema';

type Icono = ComponentProps<typeof Ionicons>['name'];

const icono = (nombre: Icono) => ({ color, size }: { color: ColorValue; size: number }) => (
  <Ionicons name={nombre} size={size} color={color as string} />
);

export default function Pestanas() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colores.primario,
          tabBarInactiveTintColor: colores.textoSec,
          tabBarStyle: { backgroundColor: colores.tarjeta, borderTopColor: colores.borde },
        }}
      >
        <Tabs.Screen name="inicio" options={{ title: 'Inicio', tabBarIcon: icono('home-outline') }} />
        <Tabs.Screen name="mascotas" options={{ title: 'Mascotas', tabBarIcon: icono('paw-outline') }} />
        <Tabs.Screen name="historial" options={{ title: 'Historial', tabBarIcon: icono('stats-chart-outline') }} />
        <Tabs.Screen name="alertas" options={{ title: 'Alertas', tabBarIcon: icono('notifications-outline') }} />
        <Tabs.Screen name="ajustes" options={{ title: 'Ajustes', tabBarIcon: icono('settings-outline') }} />
      </Tabs>
      <Banner />
      <BotonSimular />
    </>
  );
}