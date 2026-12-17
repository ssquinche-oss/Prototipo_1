import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import FotoMascota from '../components/FotoMascota';
import Pantalla from '../components/Pantalla';
import Tarjeta from '../components/Tarjeta';
import Volver from '../components/Volver';
import { colores } from '../constants/tema';
import { useApp } from '../state/useApp';

export default function Collares() {
  const router = useRouter();
  const mascotas = useApp((s) => s.mascotas);

  return (
    <Pantalla titulo="Editar mascota y collar" subtitulo="Elige una mascota">
      <Volver />
      {mascotas.length === 0 && (
        <Text style={{ color: colores.textoSec }}>No tienes mascotas registradas.</Text>
      )}
      {mascotas.map((m) => (
        <Pressable key={m.id} onPress={() => router.push(`/configuracion?id=${m.id}&collar=1`)}>
          <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <FotoMascota foto={m.foto} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 17, fontWeight: '700', color: colores.texto }}>{m.nombre}</Text>
              <Text style={{ fontSize: 13, color: colores.textoSec }}>Collar: {m.codigo}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colores.textoSec} />
          </Tarjeta>
        </Pressable>
      ))}
    </Pantalla>
  );
}