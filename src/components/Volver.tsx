import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { colores } from '../constants/tema';

export default function Volver() {
  const router = useRouter();
  if (!router.canGoBack()) return null;

  return (
    <Pressable
      onPress={() => router.back()}
      hitSlop={8}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' }}
    >
      <Ionicons name="chevron-back" size={20} color={colores.primario} />
      <Text style={{ fontWeight: '600', color: colores.primario }}>Volver</Text>
    </Pressable>
  );
}