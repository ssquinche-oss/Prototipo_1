import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Switch, Text, View } from 'react-native';
import Boton from '../../components/Boton';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';

export default function Ajustes() {
  const router = useRouter();
  const ajustes = useApp((s) => s.ajustes);
  const cambiarUmbral = useApp((s) => s.cambiarUmbral);
  const cambiarNotificaciones = useApp((s) => s.cambiarNotificaciones);
  const cerrarSesion = useApp((s) => s.cerrarSesion);

  const paso = (delta: number) => cambiarUmbral(Math.min(41.5, Math.max(37.5, ajustes.umbral + delta)));

  const redondo = (nombre: 'add' | 'remove', delta: number) => (
    <Pressable
      onPress={() => void paso(delta)}
      style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colores.primarioSuave, alignItems: 'center', justifyContent: 'center' }}
    >
      <Ionicons name={nombre} size={22} color={colores.primario} />
    </Pressable>
  );

  return (
    <Pantalla titulo="Ajustes">
      <Tarjeta estilo={{ gap: 12 }}>
        <Text style={{ fontWeight: '600', color: colores.texto }}>Umbral de temperatura</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          {redondo('remove', -0.1)}
          <Text style={{ fontSize: 30, fontWeight: '700', color: colores.texto }}>{ajustes.umbral.toFixed(1)} °C</Text>
          {redondo('add', 0.1)}
        </View>
      </Tarjeta>

      <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ fontWeight: '600', color: colores.texto }}>Notificaciones</Text>
        <Switch
          value={ajustes.notificaciones}
          onValueChange={(v) => void cambiarNotificaciones(v)}
          trackColor={{ true: colores.primario }}
        />
      </Tarjeta>

      <Pressable onPress={() => router.push('/configuracion')}>
        <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontWeight: '600', color: colores.texto }}>Editar mascota y collar</Text>
          <Ionicons name="chevron-forward" size={20} color={colores.textoSec} />
        </Tarjeta>
      </Pressable>

      <Boton
        titulo="Cerrar sesión"
        variante="peligro"
        onPress={async () => {
          await cerrarSesion();
          router.replace('/');
        }}
      />
    </Pantalla>
  );
}