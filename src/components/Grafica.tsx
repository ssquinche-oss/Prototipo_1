import Svg, { Circle, Line, Polyline, Text as SvgText } from 'react-native-svg';
import { colores } from '../constants/tema';

export interface Punto { valor: number; etiqueta: string; alerta: boolean }

const MIN = 36;
const MAX = 41;
const MARGEN = 24;

export default function Grafica({ datos, ancho, alto = 170, umbral }: { datos: Punto[]; ancho: number; alto?: number; umbral: number }) {
  const x = (i: number) => (datos.length < 2 ? ancho / 2 : MARGEN + (i * (ancho - 2 * MARGEN)) / (datos.length - 1));
  const y = (v: number) => {
    const c = Math.min(Math.max(v, MIN), MAX);
    return alto - MARGEN - ((c - MIN) / (MAX - MIN)) * (alto - 2 * MARGEN);
  };
  const puntos = datos.map((d, i) => `${x(i)},${y(d.valor)}`).join(' ');

  return (
    <Svg width={ancho} height={alto + 20}>
      <Line x1={MARGEN} x2={ancho - MARGEN} y1={y(umbral)} y2={y(umbral)} stroke={colores.alerta} strokeWidth={1} strokeDasharray="4 4" />
      <Polyline points={puntos} fill="none" stroke={colores.primario} strokeWidth={2.5} />
      {datos.map((d, i) => (
        <Circle key={i} cx={x(i)} cy={y(d.valor)} r={4} fill={d.alerta ? colores.alerta : colores.normal} />
      ))}
      {datos.map((d, i) => (
        <SvgText key={`e${i}`} x={x(i)} y={alto + 14} fontSize={10} fill={colores.textoTenue} textAnchor="middle">
          {d.etiqueta}
        </SvgText>
      ))}
    </Svg>
  );
}