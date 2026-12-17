import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import Boton from '../components/Boton';
import Campo from '../components/Campo';
import FotoMascota from '../components/FotoMascota';
import Pantalla from '../components/Pantalla';
import Tarjeta from '../components/Tarjeta';
import Volver from '../components/Volver';
import { colores } from '../constants/tema';
import { elegirFoto, guardarFoto } from '../data/fotos';
import { useApp } from '../state/useApp';

type OpcionEspecie = 'Perro' | 'Gato' | 'Otros';

export default function Configuracion() {
  const router = useRouter();
  const { id, modo, collar } = useLocalSearchParams<{ id?: string; modo?: string; collar?: string }>();
  // El collar solo se edita desde Ajustes; al crear una mascota también se pide
  const editaCollar = modo === 'nuevo' || collar === '1';

  const mascotas = useApp((s) => s.mascotas);
  const mascotaActiva = useApp((s) => s.mascota);
  const guardarMascota = useApp((s) => s.guardarMascota);

  // Si modo === 'nuevo', arrancamos vacío; si viene id, buscamos esa mascota; si no, usamos la activa
  const mascotaAEditar =
    modo === 'nuevo'
      ? null
      : id
      ? mascotas.find((m) => m.id === id) ?? null
      : mascotaActiva;

  const esEspeciePredefinida = (esp?: string): esp is 'Perro' | 'Gato' =>
    esp === 'Perro' || esp === 'Gato';

  const [nombre, setNombre] = useState('');
  const [opcionEspecie, setOpcionEspecie] = useState<OpcionEspecie>('Perro');
  const [otraEspecie, setOtraEspecie] = useState('');
  const [edad, setEdad] = useState('');
  const [codigo, setCodigo] = useState('');
  const [error, setError] = useState('');
  const [foto, setFoto] = useState<string | undefined>();
  const [fotoNueva, setFotoNueva] = useState<string | null>(null); // aún sin guardar
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (mascotaAEditar) {
      setNombre(mascotaAEditar.nombre);
      if (esEspeciePredefinida(mascotaAEditar.especie)) {
        setOpcionEspecie(mascotaAEditar.especie);
        setOtraEspecie('');
      } else {
        setOpcionEspecie('Otros');
        setOtraEspecie(mascotaAEditar.especie);
      }
      setEdad(mascotaAEditar.edad);
      setCodigo(mascotaAEditar.codigo);
      setFoto(mascotaAEditar.foto);
    } else {
      setNombre('');
      setOpcionEspecie('Perro');
      setOtraEspecie('');
      setEdad('');
      setCodigo('');
      setFoto(undefined);
    }
    setFotoNueva(null);
    setError('');
  }, [mascotaAEditar?.id, modo]);

  async function guardar() {
    const especieFinal = opcionEspecie === 'Otros' ? otraEspecie.trim() : opcionEspecie;

    if (!nombre.trim() || !especieFinal || !edad.trim() || !codigo.trim()) {
      return setError('Completa todos los campos, incluyendo la especie.');
    }

    if (guardando) return;
    setGuardando(true);
    try {
      await guardarMascota({
        id: mascotaAEditar?.id,
        nombre: nombre.trim(),
        especie: especieFinal,
        edad: edad.trim(),
        codigo: codigo.trim().toUpperCase(),
        foto: fotoNueva ? await guardarFoto(fotoNueva) : foto,
      });
    } catch {
      setGuardando(false);
      return setError('No se pudo guardar. Intenta con otra imagen.');
    }

    if (router.canGoBack()) router.back();
    else router.replace('/inicio');
  }

  async function cambiarFoto(origen: 'galeria' | 'camara') {
    try {
      const uri = await elegirFoto(origen);
      if (uri) setFotoNueva(uri);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo abrir la imagen.');
    }
  }

  const chip = (valor: OpcionEspecie) => (
    <Pressable
      key={valor}
      onPress={() => setOpcionEspecie(valor)}
      style={{
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: opcionEspecie === valor ? colores.primarioSuave : colores.campo,
      }}
    >
      <Text style={{ fontWeight: '600', color: opcionEspecie === valor ? colores.primario : colores.textoSec }}>
        {valor}
      </Text>
    </Pressable>
  );

  return (
    <Pantalla
      titulo={mascotaAEditar ? `Editar a ${mascotaAEditar.nombre}` : 'Nueva mascota y collar'}
      subtitulo="Registra los datos de tu mascota y vincula su collar ESP32."
    >
      <Volver />
      <Tarjeta estilo={{ gap: 14 }}>
        <View style={{ alignItems: 'center', gap: 10 }}>
          <FotoMascota foto={fotoNueva ?? foto} tamano={120} />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Boton titulo="  Galería  " variante="suave" onPress={() => void cambiarFoto('galeria')} />
            {Platform.OS !== 'web' && (
              <Boton titulo="  Cámara  " variante="suave" onPress={() => void cambiarFoto('camara')} />
            )}
          </View>
          {(fotoNueva || foto) && (
            <Pressable
              onPress={() => {
                setFotoNueva(null);
                setFoto(undefined);
              }}
            >
              <Text style={{ color: colores.alerta, fontWeight: '600' }}>Quitar foto</Text>
            </Pressable>
          )}
        </View>

        <Campo etiqueta="Nombre de la mascota" valor={nombre} onCambio={setNombre} placeholder="Nombre de la mascota" />

        <View style={{ gap: 6 }}>
          <Text style={{ fontSize: 13, fontWeight: '600', color: colores.textoSec }}>Especie</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {(['Perro', 'Gato', 'Otros'] as const).map(chip)}
          </View>
        </View>

        {opcionEspecie === 'Otros' && (
          <Campo
            etiqueta="Especifica la especie"
            valor={otraEspecie}
            onCambio={setOtraEspecie}
            placeholder="Ej. Conejo, Hurón..."
          />
        )}

        <Campo etiqueta="Edad (años)" valor={edad} onCambio={setEdad} placeholder="Edad en años animales" teclado="numeric" />
        {editaCollar && (
          <Campo etiqueta="Código del collar" valor={codigo} onCambio={setCodigo} placeholder="ESP32..." />
        )}

        {error ? <Text style={{ color: colores.alerta }}>{error}</Text> : null}

        <Boton titulo={mascotaAEditar ? 'Guardar cambios' : 'Guardar y vincular'} onPress={guardar} />
      </Tarjeta>
    </Pantalla>
  );
}