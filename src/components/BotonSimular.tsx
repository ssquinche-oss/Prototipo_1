import { Ionicons } from '@expo/vector-icons';
import { ComponentProps, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores } from '../constants/tema';
import { useApp } from '../state/useApp';
import { Escenario } from '../tipos';

type Icono = ComponentProps<typeof Ionicons>['name'];

const OPCIONES: { id: Escenario; titulo: string; detalle: string; icono: Icono; color: string }[] = [
  { id: 'normal', titulo: 'Normal', detalle: 'Restablece temperatura, actividad y conexión', icono: 'checkmark-circle-outline', color: colores.normal },
  { id: 'fiebre', titulo: 'Fiebre (40 °C)', detalle: 'Inmediato', icono: 'thermometer-outline', color: colores.alerta },
  { id: 'agitacion', titulo: 'Agitación', detalle: 'Tras 10 segundos', icono: 'flash-outline', color: colores.ambar },
  { id: 'sinConexion', titulo: 'Sin conexión', detalle: 'Tras 10 segundos', icono: 'cloud-offline-outline', color: colores.primario },
];

export default function BotonSimular() {
  const [abierto, setAbierto] = useState(false);
  const simular = useApp((s) => s.simular);
  const pendiente = useApp((s) => s.pendiente);
  const insets = useSafeAreaInsets();

  return (
    <>
      <View style={{ position: 'absolute', right: 16, bottom: insets.bottom + 80, alignItems: 'flex-end', gap: 8 }}>
        {pendiente ? (
          <View style={{ backgroundColor: colores.texto, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 12 }}>{pendiente}</Text>
          </View>
        ) : null}
        <Pressable
          onPress={() => setAbierto(true)}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colores.primario, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 12 }}
        >
          <Ionicons name="flask-outline" size={18} color="#FFFFFF" />
          <Text style={{ color: '#FFFFFF', fontWeight: '600' }}>Simular</Text>
        </Pressable>
      </View>

      <Modal visible={abierto} transparent animationType="slide" onRequestClose={() => setAbierto(false)}>
        <Pressable style={{ flex: 1, backgroundColor: 'rgba(34,39,62,0.4)', justifyContent: 'flex-end' }} onPress={() => setAbierto(false)}>
          <Pressable
            style={{ backgroundColor: colores.tarjeta, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: insets.bottom + 20, gap: 8 }}
            onPress={() => {}}
          >
            <Text style={{ fontSize: 18, fontWeight: '700', color: colores.texto, marginBottom: 4 }}>Simular evento del collar</Text>
            {OPCIONES.map((o) => (
              <Pressable
                key={o.id}
                onPress={() => {
                  setAbierto(false);
                  void simular(o.id);
                }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 14, backgroundColor: colores.campo }}
              >
                <Ionicons name={o.icono} size={24} color={o.color} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', color: colores.texto }}>{o.titulo}</Text>
                  <Text style={{ fontSize: 12, color: colores.textoSec }}>{o.detalle}</Text>
                </View>
              </Pressable>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}