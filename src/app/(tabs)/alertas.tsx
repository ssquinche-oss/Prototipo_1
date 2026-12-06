import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import { colores, tipoAlerta } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { fechaCorta, horaCompleta } from '../../utils/fecha';

export default function Alertas() {
  const alertas = useApp((s) => s.alertas);

  return (
    <Pantalla titulo="Alertas" subtitulo={`${alertas.length} registradas`}>
      {alertas.length === 0 ? (
        <Text style={{ color: colores.textoSec, textAlign: 'center', marginTop: 24 }}>Sin alertas registradas.</Text>
      ) : (
        alertas.map((a) => {
          const t = tipoAlerta[a.tipo];
          return (
            <Tarjeta key={a.id} estilo={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: t.fondo, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={t.icono} size={22} color={t.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', color: colores.texto }}>{a.motivo}</Text>
                <Text style={{ fontSize: 12, color: colores.textoSec }}>
                  {fechaCorta(a.fecha)} · {horaCompleta(a.fecha)}
                </Text>
              </View>
            </Tarjeta>
          );
        })
      )}
    </Pantalla>
  );
}