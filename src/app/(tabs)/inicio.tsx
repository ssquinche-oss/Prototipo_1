import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Insignia from '../../components/Insignia';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { horaCompleta } from '../../utils/fecha';

export default function Inicio() {
  const router = useRouter();
  const mascotas = useApp((s) => s.mascotas);
  const mascota = useApp((s) => s.mascota);
  const seleccionarMascota = useApp((s) => s.seleccionarMascota);
  const actual = useApp((s) => s.actual);
  const umbral = useApp((s) => s.ajustes.umbral);

  const alerta = actual.estado === 'alerta';
  const calor = actual.temperatura >= umbral;

  return (
    <Pantalla titulo="Inicio">
      {/* Selector de mascotas + botón para añadir otra */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, paddingVertical: 2 }}
      >
        {mascotas.map((m) => {
          const activa = m.id === mascota?.id;
          return (
            <Pressable
              key={m.id}
              onPress={() => seleccionarMascota(m.id)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: activa ? colores.primario : colores.campo,
              }}
            >
              <Ionicons
                name="paw"
                size={14}
                color={activa ? '#FFFFFF' : colores.textoSec}
              />
              <Text
                style={{
                  fontWeight: '600',
                  fontSize: 13,
                  color: activa ? '#FFFFFF' : colores.textoSec,
                }}
              >
                {m.nombre}
              </Text>
            </Pressable>
          );
        })}

        <Pressable
          onPress={() => router.push('/configuracion?modo=nuevo')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 4,
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 20,
            backgroundColor: colores.primarioSuave,
          }}
        >
          <Ionicons name="add" size={16} color={colores.primario} />
          <Text style={{ fontWeight: '600', fontSize: 13, color: colores.primario }}>
            Añadir
          </Text>
        </Pressable>
      </ScrollView>

      {/* Tarjeta principal de la mascota activa con botón de editar */}
      <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: colores.primarioSuave, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="paw-outline" size={26} color={colores.primario} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colores.texto }}>{mascota?.nombre}</Text>
            {mascota && (
              <Pressable
                onPress={() => router.push(`/configuracion?id=${mascota.id}`)}
                hitSlop={8}
                style={{ padding: 4 }}
              >
                <Ionicons name="create-outline" size={18} color={colores.primario} />
              </Pressable>
            )}
          </View>
          <Text style={{ color: colores.textoSec }}>
            {mascota?.especie} · {mascota?.edad} años
          </Text>
          <Text style={{ fontSize: 11, color: colores.textoSec, marginTop: 2 }}>
            Collar: {mascota?.codigo}
          </Text>
        </View>
        <Insignia alerta={alerta} />
      </Tarjeta>

      <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Ionicons
          name={actual.conectado ? 'wifi-outline' : 'cloud-offline-outline'}
          size={22}
          color={actual.conectado ? colores.normal : colores.alerta}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '600', color: colores.texto }}>{actual.conectado ? 'Collar conectado por Wi-Fi' : 'Collar sin conexión'}</Text>
          <Text style={{ fontSize: 12, color: colores.textoSec }}>Última lectura: {horaCompleta(actual.hora)}</Text>
        </View>
      </Tarjeta>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Tarjeta estilo={{ flex: 1, backgroundColor: calor ? colores.alertaSuave : colores.cieloSuave, gap: 6 }}>
          <Ionicons name="thermometer-outline" size={22} color={calor ? colores.alerta : colores.cielo} />
          <Text style={{ fontSize: 26, fontWeight: '700', color: colores.texto }}>{actual.temperatura.toFixed(1)} °C</Text>
          <Text style={{ fontSize: 12, color: colores.textoSec }}>Temperatura · umbral {umbral.toFixed(1)} °C</Text>
        </Tarjeta>
        <Tarjeta estilo={{ flex: 1, backgroundColor: colores.primarioSuave, gap: 6 }}>
          <Ionicons name="pulse-outline" size={22} color={colores.primario} />
          <Text style={{ fontSize: 26, fontWeight: '700', color: colores.texto }}>{actual.actividad}</Text>
          <Text style={{ fontSize: 12, color: colores.textoSec }}>Actividad</Text>
        </Tarjeta>
      </View>

      <Text style={{ color: colores.textoSec, paddingHorizontal: 4 }}>{actual.mensaje}</Text>
    </Pantalla>
  );
}