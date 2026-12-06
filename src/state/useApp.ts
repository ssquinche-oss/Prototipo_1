import { create } from 'zustand';
import { Alerta, Escenario, Lectura, Mascota, TipoAlerta } from '../tipos';
import {
  Ajustes, Sesion, borrarSesion, guardarAjustes, guardarMascota, guardarSesion,
  leerAjustes, leerMascota, leerSesion,
} from '../data/almacenamiento';
import { insertarAlerta, insertarLectura, listarAlertas, sembrarSiVacio, ultimasLecturas } from '../data/db';

interface Actual {
  temperatura: number;
  actividad: string;
  conectado: boolean;
  estado: 'normal' | 'alerta';
  mensaje: string;
  hora: string;
}
interface Banner { titulo: string; mensaje: string; tipo: TipoAlerta }

interface AppState {
  listo: boolean;
  sesion: Sesion | null;
  mascota: Mascota | null;
  ajustes: Ajustes;
  lecturas: Lectura[];
  alertas: Alerta[];
  actual: Actual;
  banner: Banner | null;
  pendiente: string | null;
  iniciar: () => Promise<void>;
  iniciarSesion: (s: Sesion) => Promise<void>;
  cerrarSesion: () => Promise<void>;
  registrarMascota: (m: Mascota) => Promise<void>;
  cambiarUmbral: (valor: number) => Promise<void>;
  cambiarNotificaciones: (valor: boolean) => Promise<void>;
  simular: (e: Escenario) => Promise<void>;
  cerrarBanner: () => void;
}

const AJUSTES_INICIALES: Ajustes = { umbral: 39.5, notificaciones: true };

let temporizador: ReturnType<typeof setInterval> | null = null;
function cancelar() {
  if (temporizador) {
    clearInterval(temporizador);
    temporizador = null;
  }
}

export const useApp = create<AppState>((set, get) => {
  const ahora = () => new Date().toISOString();
  const nombre = () => get().mascota?.nombre ?? 'La mascota';

  const refrescar = async () => set({ lecturas: await ultimasLecturas(30), alertas: await listarAlertas() });

  const lectura = async (temperatura: number, actividad: string, alerta: boolean) => {
    await insertarLectura({ fecha: ahora(), temperatura, actividad, alerta: alerta ? 1 : 0 });
    await refrescar();
  };

  const evento = async (tipo: TipoAlerta, titulo: string, motivo: string, mensaje: string) => {
    await insertarAlerta({ fecha: ahora(), tipo, motivo });
    await refrescar();
    if (get().ajustes.notificaciones) set({ banner: { titulo, mensaje, tipo } });
  };

  const cuenta = (seg: number, texto: string, fin: () => Promise<void>) => {
    let resto = seg;
    set({ pendiente: `${texto}: ${resto} s` });
    temporizador = setInterval(() => {
      resto -= 1;
      if (resto <= 0) {
        cancelar();
        set({ pendiente: null });
        void fin();
      } else {
        set({ pendiente: `${texto}: ${resto} s` });
      }
    }, 1000);
  };

  const escenarios: Record<Escenario, () => Promise<void>> = {
    normal: async () => {
      set({
        banner: null,
        actual: { temperatura: 38.5, actividad: 'Moderada', conectado: true, estado: 'normal', mensaje: 'Signos estables dentro del hogar.', hora: ahora() },
      });
      await lectura(38.5, 'Moderada', false);
    },
    fiebre: async () => {
      const umbral = get().ajustes.umbral;
      set({
        actual: { temperatura: 40.0, actividad: 'Baja', conectado: true, estado: 'alerta', mensaje: `Temperatura de 40.0 °C sobre el umbral de ${umbral.toFixed(1)} °C.`, hora: ahora() },
      });
      await lectura(40.0, 'Baja', true);
      await evento('fiebre', 'Temperatura elevada', 'Temperatura elevada (40.0 °C)', `${nombre()} registró 40.0 °C.`);
    },
    agitacion: async () => {
      set({
        actual: { temperatura: 38.9, actividad: 'Alta', conectado: true, estado: 'alerta', mensaje: 'Movimientos bruscos sostenidos detectados por el acelerómetro.', hora: ahora() },
      });
      await lectura(38.9, 'Alta', true);
      await evento('agitacion', 'Mascota alterada', 'Mascota alterada (agitación prolongada)', `${nombre()} presenta agitación sostenida.`);
    },
    sinConexion: async () => {
      set({
        actual: { ...get().actual, conectado: false, actividad: 'Sin señal', estado: 'alerta', mensaje: 'El collar dejó de enviar lecturas por Wi-Fi.', hora: ahora() },
      });
      await evento('conexion', 'Collar sin conexión', 'Collar sin conexión Wi-Fi', `Se perdió la comunicación con el collar de ${nombre()}.`);
    },
  };

  return {
    listo: false,
    sesion: null,
    mascota: null,
    ajustes: AJUSTES_INICIALES,
    lecturas: [],
    alertas: [],
    actual: { temperatura: 38.5, actividad: 'Moderada', conectado: true, estado: 'normal', mensaje: 'Signos estables dentro del hogar.', hora: ahora() },
    banner: null,
    pendiente: null,

    iniciar: async () => {
      await sembrarSiVacio();
      const [sesion, mascota, ajustes] = await Promise.all([leerSesion(), leerMascota(), leerAjustes()]);
      set({ sesion, mascota, ajustes: ajustes ?? AJUSTES_INICIALES });
      await refrescar();
      set({ listo: true });
    },

    iniciarSesion: async (s) => {
      await guardarSesion(s);
      set({ sesion: s });
    },

    cerrarSesion: async () => {
      cancelar();
      await borrarSesion();
      set({ sesion: null, banner: null, pendiente: null });
    },

    registrarMascota: async (m) => {
      await guardarMascota(m);
      set({ mascota: m });
    },

    cambiarUmbral: async (valor) => {
      const ajustes = { ...get().ajustes, umbral: Math.round(valor * 10) / 10 };
      set({ ajustes });
      await guardarAjustes(ajustes);
    },

    cambiarNotificaciones: async (valor) => {
      const ajustes = { ...get().ajustes, notificaciones: valor };
      set({ ajustes });
      await guardarAjustes(ajustes);
    },

    simular: async (e) => {
      cancelar();
      set({ pendiente: null });
      if (e === 'agitacion') cuenta(10, 'Agitación en', escenarios.agitacion);
      else if (e === 'sinConexion') cuenta(10, 'Pérdida de conexión en', escenarios.sinConexion);
      else await escenarios[e]();
    },

    cerrarBanner: () => set({ banner: null }),
  };
});