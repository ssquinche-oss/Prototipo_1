import * as SQLite from 'expo-sqlite';
import { Alerta, Lectura } from '../tipos';

let db: SQLite.SQLiteDatabase | null = null;

export async function abrirDb() {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('collar.db');
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS lecturas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fecha TEXT NOT NULL,
      temperatura REAL NOT NULL,
      actividad TEXT NOT NULL,
      alerta INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS alertas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fecha TEXT NOT NULL,
      tipo TEXT NOT NULL,
      motivo TEXT NOT NULL
    );
  `);
  return db;
}

export async function insertarLectura(l: Omit<Lectura, 'id'>) {
  const d = await abrirDb();
  await d.runAsync(
    'INSERT INTO lecturas (fecha, temperatura, actividad, alerta) VALUES (?, ?, ?, ?)',
    l.fecha, l.temperatura, l.actividad, l.alerta
  );
}

export async function ultimasLecturas(n = 30) {
  const d = await abrirDb();
  return d.getAllAsync<Lectura>('SELECT * FROM lecturas ORDER BY id DESC LIMIT ?', n);
}

export async function insertarAlerta(a: Omit<Alerta, 'id'>) {
  const d = await abrirDb();
  await d.runAsync('INSERT INTO alertas (fecha, tipo, motivo) VALUES (?, ?, ?)', a.fecha, a.tipo, a.motivo);
}

export async function listarAlertas() {
  const d = await abrirDb();
  return d.getAllAsync<Alerta>('SELECT * FROM alertas ORDER BY id DESC');
}

export async function sembrarSiVacio() {
  const d = await abrirDb();
  const r = await d.getFirstAsync<{ n: number }>('SELECT COUNT(*) AS n FROM lecturas');
  if ((r?.n ?? 0) > 0) return;
  const temps = [38.1, 38.3, 38.6, 38.4, 38.7, 38.5];
  const acts = ['Baja', 'Moderada', 'Moderada', 'Moderada', 'Alta', 'Moderada'];
  const ahora = Date.now();
  for (let i = 0; i < temps.length; i++) {
    const fecha = new Date(ahora - (temps.length - i) * 30 * 60000).toISOString();
    await insertarLectura({ fecha, temperatura: temps[i], actividad: acts[i], alerta: 0 });
  }
}