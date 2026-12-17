import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Boton from '../../components/Boton';
import FotoMascota from '../../components/FotoMascota';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { confirmarEliminar } from '../../utils/confirmar';

export default function Mascotas() {
  const router = useRouter();
  const mascotas = useApp((s) => s.mascotas);
  const activa = useApp((s) => s.mascota);
  const eliminarMascota = useApp((s) => s.eliminarMascota);

  return (
    <Pantalla titulo="Mascotas" subtitulo={`${mascotas.length} registradas`}>
      <Boton titulo="+ Añadir mascota" onPress={() => router.push('/configuracion?modo=nuevo')} />

      {mascotas.length === 0 ? (
        <Text style={{ color: colores.textoSec, textAlign: 'center', marginTop: 24 }}>
          Aún no tienes mascotas registradas.
        </Text>
      ) : (
        mascotas.map((m) => (
          <Tarjeta key={m.id} estilo={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Pressable
              onPress={() => router.push({ pathname: '/mascota/[id]', params: { id: m.id } })}
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 }}
            >
              <FotoMascota foto={m.foto} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 17, fontWeight: '700', color: colores.texto }}>{m.nombre}</Text>
                <Text style={{ fontSize: 13, color: colores.textoSec }}>
                  {m.especie} · {m.edad} años
                </Text>
                {m.id === activa?.id && (
                  <Text style={{ fontSize: 12, fontWeight: '700', color: colores.primario }}>Activa</Text>
                )}
              </View>
            </Pressable>

            <Pressable
              onPress={() => router.push(`/configuracion?id=${m.id}`)}
              hitSlop={6}
              style={{ padding: 8 }}
              accessibilityLabel={`Editar a ${m.nombre}`}
            >
              <Ionicons name="create-outline" size={22} color={colores.primario} />
            </Pressable>
            <Pressable
              onPress={() => confirmarEliminar(m.nombre, () => void eliminarMascota(m.id))}
              hitSlop={6}
              style={{ padding: 8 }}
              accessibilityLabel={`Eliminar a ${m.nombre}`}
            >
              <Ionicons name="trash-outline" size={22} color={colores.alerta} />
            </Pressable>
          </Tarjeta>
        ))
      )}
    </Pantalla>
  );
}