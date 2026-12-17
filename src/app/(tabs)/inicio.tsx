import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import Boton from '../../components/Boton';
import FotoMascota from '../../components/FotoMascota';
import Insignia from '../../components/Insignia';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { horaCompleta } from '../../utils/fecha';

export default function Inicio() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const mascotas = useApp((s) => s.mascotas);
  const mascota = useApp((s) => s.mascota);
  const seleccionarMascota = useApp((s) => s.seleccionarMascota);
  const actual = useApp((s) => s.actual);
  const umbral = useApp((s) => s.ajustes.umbral);
  const [verEstado, setVerEstado] = useState(false);

  const alerta = actual.estado === 'alerta';
  const calor = actual.temperatura >= umbral;
  const tamanoFoto = Math.min((width - 64) / 2, 170);

  if (mascotas.length === 0) {
    return (
      <Pantalla titulo="Inicio" subtitulo="No tienes mascotas registradas.">
        <Boton titulo="Ir a Mascotas" onPress={() => router.navigate('/mascotas')} />
      </Pantalla>
    );
  }

  // Sección de elección: foto grande y nombre
  if (!verEstado || !mascota) {
    return (
      <Pantalla titulo="Inicio" subtitulo="Elige una mascota">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
          {mascotas.map((m) => (
            <Pressable
              key={m.id}
              onPress={async () => {
                await seleccionarMascota(m.id);
                setVerEstado(true);
              }}
              style={{ width: tamanoFoto, alignItems: 'center', gap: 8 }}
            >
              <FotoMascota foto={m.foto} tamano={tamanoFoto} />
              <Text style={{ fontSize: 17, fontWeight: '700', color: colores.texto }}>{m.nombre}</Text>
            </Pressable>
          ))}
        </View>
      </Pantalla>
    );
  }

  // Estado general de la mascota elegida
  return (
    <Pantalla titulo="Inicio">
      <Pressable
        onPress={() => setVerEstado(false)}
        hitSlop={8}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' }}
      >
        <Ionicons name="chevron-back" size={20} color={colores.primario} />
        <Text style={{ fontWeight: '600', color: colores.primario }}>Volver</Text>
      </Pressable>

      <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <FotoMascota foto={mascota.foto} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colores.texto }}>{mascota.nombre}</Text>
            <Pressable
              onPress={() => router.push(`/configuracion?id=${mascota.id}`)}
              hitSlop={8}
              style={{ padding: 4 }}
            >
              <Ionicons name="create-outline" size={18} color={colores.primario} />
            </Pressable>
          </View>
          <Text style={{ color: colores.textoSec }}>
            {mascota.especie} · {mascota.edad} años
          </Text>
          <Text style={{ fontSize: 11, color: colores.textoSec, marginTop: 2 }}>
            Collar: {mascota.codigo}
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
          <Text style={{ fontWeight: '600', color: colores.texto }}>
            {actual.conectado ? 'Collar conectado por Wi-Fi' : 'Collar sin conexión'}
          </Text>
          <Text style={{ fontSize: 12, color: colores.textoSec }}>Última lectura: {horaCompleta(actual.hora)}</Text>
        </View>
      </Tarjeta>

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Tarjeta estilo={{ flex: 1, backgroundColor: calor ? colores.alertaSuave : colores.cieloSuave, gap: 6 }}>
          <Ionicons name="thermometer-outline" size={22} color={calor ? colores.alerta : colores.cielo} />
          <Text style={{ fontSize: 26, fontWeight: '700', color: colores.texto }}>
            {actual.temperatura.toFixed(1)} °C
          </Text>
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