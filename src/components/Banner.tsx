import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colores, tipoAlerta } from '../constants/tema';
import { useApp } from '../state/useApp';

export default function Banner() {
  const banner = useApp((s) => s.banner);
  const cerrar = useApp((s) => s.cerrarBanner);
  const insets = useSafeAreaInsets();
  const router = useRouter();

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(cerrar, 6000);
    return () => clearTimeout(t);
  }, [banner, cerrar]);

  if (!banner) return null;
  const t = tipoAlerta[banner.tipo];

  return (
    <Pressable
      onPress={() => {
        cerrar();
        router.navigate('/alertas');
      }}
      style={{
        position: 'absolute',
        top: insets.top + 8,
        left: 16,
        right: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: t.fondo,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: t.color,
        padding: 14,
      }}
    >
      <Ionicons name={t.icono} size={24} color={t.color} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: '700', color: t.color }}>{banner.titulo}</Text>
        <Text style={{ color: colores.texto, fontSize: 13 }}>{banner.mensaje}</Text>
      </View>
    </Pressable>
  );
}