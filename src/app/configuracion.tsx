import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Boton from '../components/Boton';
import Campo from '../components/Campo';
import Pantalla from '../components/Pantalla';
import Tarjeta from '../components/Tarjeta';
import { colores } from '../constants/tema';
import { useApp } from '../state/useApp';
import { Mascota } from '../tipos';

export default function Configuracion() {
  const router = useRouter();
  const actual = useApp((s) => s.mascota);
  const registrarMascota = useApp((s) => s.registrarMascota);

  const [nombre, setNombre] = useState(actual?.nombre ?? '');
  const [especie, setEspecie] = useState<Mascota['especie']>(actual?.especie ?? 'Perro');
  const [edad, setEdad] = useState(actual?.edad ?? '');
  const [codigo, setCodigo] = useState(actual?.codigo ?? '');
  const [error, setError] = useState('');

  async function guardar() {
    if (!nombre.trim() || !edad.trim() || !codigo.trim()) return setError('Completa todos los campos.');
    await registrarMascota({ nombre: nombre.trim(), especie, edad: edad.trim(), codigo: codigo.trim().toUpperCase() });
    router.replace('/inicio');
  }

  const chip = (valor: Mascota['especie']) => (
    <Pressable
      key={valor}
      onPress={() => setEspecie(valor)}
      style={{
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: especie === valor ? colores.primarioSuave : colores.campo,
      }}
    >
      <Text style={{ fontWeight: '600', color: especie === valor ? colores.primario : colores.textoSec }}>{valor}</Text>
    </Pressable>
  );

  return (
    <Pantalla titulo="Mascota y collar" subtitulo="Registra a tu mascota y vincula el collar con su código.">
      <Tarjeta estilo={{ gap: 14 }}>
        <Campo etiqueta="Nombre de la mascota" valor={nombre} onCambio={setNombre} placeholder="Luna" />
        <View style={{ gap: 6 }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colores.textoSec }}>Especie</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>{(['Perro', 'Gato'] as const).map(chip)}</View>
        </View>
        <Campo etiqueta="Edad (años)" valor={edad} onCambio={setEdad} placeholder="2" teclado="numeric" />
        <Campo etiqueta="Código del collar" valor={codigo} onCambio={setCodigo} placeholder="ESP32-LUNA-01" />
        {error ? <Text style={{ color: colores.alerta }}>{error}</Text> : null}
        <Boton titulo="Guardar y vincular" onPress={guardar} />
      </Tarjeta>
    </Pantalla>
  );
}