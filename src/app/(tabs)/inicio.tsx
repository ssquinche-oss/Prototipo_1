import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import Insignia from '../../components/Insignia';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { horaCompleta } from '../../utils/fecha';

export default function Inicio() {
  const mascota = useApp((s) => s.mascota);
  const actual = useApp((s) => s.actual);
  const umbral = useApp((s) => s.ajustes.umbral);

  const alerta = actual.estado === 'alerta';
  const calor = actual.temperatura >= umbral;

  return (
    <Pantalla titulo="Inicio">
      <Tarjeta estilo={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: colores.primarioSuave, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="paw-outline" size={26} color={colores.primario} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: colores.texto }}>{mascota?.nombre}</Text>
          <Text style={{ color: colores.textoSec }}>{mascota?.especie} · {mascota?.edad} años</Text>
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