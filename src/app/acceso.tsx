import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Boton from '../components/Boton';
import Campo from '../components/Campo';
import Pantalla from '../components/Pantalla';
import Tarjeta from '../components/Tarjeta';
import { colores } from '../constants/tema';
import { useApp } from '../state/useApp';

export default function Acceso() {
  const router = useRouter();
  const iniciarSesion = useApp((s) => s.iniciarSesion);
  const [registro, setRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  async function enviar() {
    if (registro && !nombre.trim()) return setError('Escribe tu nombre.');
    if (!correo.trim() || !clave.trim()) return setError('Ingresa correo y contraseña.');
    setError('');
    await iniciarSesion({ nombre: nombre.trim() || correo.split('@')[0], correo: correo.trim() });
    router.replace('/');
  }

  const pestana = (activa: boolean) => ({
    flex: 1,
    alignItems: 'center' as const,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: activa ? colores.tarjeta : 'transparent',
  });

  return (
    <Pantalla>
      <View style={{ alignItems: 'center', gap: 8, marginVertical: 24 }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colores.primarioSuave, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="paw-outline" size={30} color={colores.primario} />
        </View>
        <Text style={{ fontSize: 26, fontWeight: '700', color: colores.texto }}>Collar inteligente</Text>
        <Text style={{ color: colores.textoSec }}>Temperatura y actividad de tu mascota</Text>
      </View>

      <Tarjeta estilo={{ gap: 14 }}>
        <View style={{ flexDirection: 'row', backgroundColor: colores.campo, borderRadius: 12, padding: 4 }}>
          <Pressable style={pestana(!registro)} onPress={() => setRegistro(false)}>
            <Text style={{ fontWeight: '600', color: !registro ? colores.primario : colores.textoSec }}>Iniciar sesión</Text>
          </Pressable>
          <Pressable style={pestana(registro)} onPress={() => setRegistro(true)}>
            <Text style={{ fontWeight: '600', color: registro ? colores.primario : colores.textoSec }}>Registrarse</Text>
          </Pressable>
        </View>

        {registro ? <Campo etiqueta="Nombre" valor={nombre} onCambio={setNombre} placeholder="Tu nombre" /> : null}
        <Campo etiqueta="Correo electrónico" valor={correo} onCambio={setCorreo} placeholder="correo@ejemplo.com" teclado="email-address" />
        <Campo etiqueta="Contraseña" valor={clave} onCambio={setClave} placeholder="Contraseña" secreto />

        {error ? <Text style={{ color: colores.alerta }}>{error}</Text> : null}
        <Boton titulo={registro ? 'Crear cuenta' : 'Iniciar sesión'} onPress={enviar} />
      </Tarjeta>
    </Pantalla>
  );
}