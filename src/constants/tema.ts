export const colores = {
  fondo: '#F5EFE6',
  tarjeta: '#FDFBF7',
  campo: '#EDE4D8',
  borde: '#DFD3C3',
  texto: '#2C2A29',
  textoSec: '#6E6863',
  textoTenue: '#9B948E',
  primario: '#E07A5F',
  primarioSuave: '#FBEAE5',
  normal: '#5B9BD5',
  normalSuave: '#E6F1FA',
  alerta: '#D95D5D',
  alertaSuave: '#FCE8E8',
  ambar: '#D48C46',
  ambarSuave: '#FCF0E3',
  cielo: '#6BA4B8',
  cieloSuave: '#E8F3F6',
};

export const radio = 16;

export const tipoAlerta = {
  fiebre: { icono: 'thermometer-outline', color: colores.alerta, fondo: colores.alertaSuave },
  agitacion: { icono: 'flash-outline', color: colores.ambar, fondo: colores.ambarSuave },
  conexion: { icono: 'cloud-offline-outline', color: colores.primario, fondo: colores.primarioSuave },
} as const;