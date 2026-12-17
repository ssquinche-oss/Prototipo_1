import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import Boton from '../../components/Boton';
import FotoMascota from '../../components/FotoMascota';
import Pantalla from '../../components/Pantalla';
import Tarjeta from '../../components/Tarjeta';
import Volver from '../../components/Volver';
import { colores } from '../../constants/tema';
import { useApp } from '../../state/useApp';
import { confirmarEliminar } from '../../utils/confirmar';

export default function DetalleMascota() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const mascota = useApp((s) => s.mascotas.find((m) => m.id === id));
  const activaId = useApp((s) => s.mascota?.id);
  const seleccionarMascota = useApp((s) => s.seleccionarMascota);
  const eliminarMascota = useApp((s) => s.eliminarMascota);

  const salir = () => (router.canGoBack() ? router.back() : router.replace('/mascotas'));

  if (!mascota) {
    return (
      <Pantalla titulo="Mascota no encontrada">
        <Boton titulo="Ir a Mascotas" onPress={() => router.replace('/mascotas')} />
      </Pantalla>
    );
  }

  const fila = (etiqueta: string, valor: string) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text style={{ color: colores.textoSec }}>{etiqueta}</Text>
      <Text style={{ fontWeight: '600', color: colores.texto }}>{valor}</Text>
    </View>
  );

  return (
    <Pantalla>
      <Volver />

      <View style={{ alignItems: 'center', gap: 10 }}>
        <FotoMascota foto={mascota.foto} tamano={160} />
        <Text style={{ fontSize: 26, fontWeight: '700', color: colores.texto }}>{mascota.nombre}</Text>
      </View>

      <Tarjeta estilo={{ gap: 12 }}>
        {fila('Especie', mascota.especie)}
        {fila('Edad', `${mascota.edad} años`)}
        {fila('Código del collar', mascota.codigo)}
      </Tarjeta>

      {mascota.id !== activaId && (
        <Boton
          titulo="Monitorear esta mascota"
          onPress={async () => {
            await seleccionarMascota(mascota.id);
            router.navigate('/inicio');
          }}
        />
      )}
      <Boton titulo="Editar" variante="suave" onPress={() => router.push(`/configuracion?id=${mascota.id}`)} />
      <Boton
        titulo="Eliminar"
        variante="peligro"
        onPress={() =>
          confirmarEliminar(mascota.nombre, async () => {
            salir();
            await eliminarMascota(mascota.id);
          })
        }
      />
    </Pantalla>
  );
}