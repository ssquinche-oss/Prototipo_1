export const colores = {
  fondo: '#F7F8FC',
  tarjeta: '#FFFFFF',
  campo: '#F3F5FB',
  borde: '#E6E9F4',
  texto: '#22273E',
  textoSec: '#6C7390',
  textoTenue: '#949BB5',
  primario: '#6E5DF6',
  primarioSuave: '#ECE8FF',
  normal: '#1FA17A',
  normalSuave: '#E1F7EF',
  alerta: '#DF4B69',
  alertaSuave: '#FFE7EC',
  ambar: '#D68018',
  ambarSuave: '#FFF3DC',
  cielo: '#3882D6',
  cieloSuave: '#E6F2FE',
};

export const radio = 16;

export const tipoAlerta = {
  fiebre: { icono: 'thermometer-outline', color: colores.alerta, fondo: colores.alertaSuave },
  agitacion: { icono: 'flash-outline', color: colores.ambar, fondo: colores.ambarSuave },
  conexion: { icono: 'cloud-offline-outline', color: colores.primario, fondo: colores.primarioSuave },
} as const;