import { Text, View, useWindowDimensions } from 'react-native';
import Grafica from '../../components/Grafica';
import Insignia from '../../components/Insignia';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { hora } from '../../utils/fecha';

export default function Historial() {
  const lecturas = useApp((s) => s.lecturas);
  const umbral = useApp((s) => s.ajustes.umbral);
  const { width } = useWindowDimensions();

  const datos = lecturas
    .slice(0, 7)
    .reverse()
    .map((l) => ({ valor: l.temperatura, etiqueta: hora(l.fecha), alerta: l.alerta === 1 }));

  return (
    <Pantalla titulo="Historial" subtitulo="Temperatura de las últimas lecturas">
      <Tarjeta>
        <Grafica datos={datos} ancho={width - 72} umbral={umbral} />
      </Tarjeta>

      <Tarjeta estilo={{ gap: 12 }}>
        {lecturas.map((l) => (
          <View key={l.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Text style={{ width: 48, color: colores.textoSec }}>{hora(l.fecha)}</Text>
            <Text style={{ flex: 1, fontWeight: '600', color: colores.texto }}>
              {l.temperatura.toFixed(1)} °C · {l.actividad}
            </Text>
            <Insignia alerta={l.alerta === 1} />
          </View>
        ))}
      </Tarjeta>
    </Pantalla>
  );
}