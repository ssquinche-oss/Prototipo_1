const p = (n: number) => String(n).padStart(2, '0');

export const hora = (iso: string) => {
  const d = new Date(iso);
  return `${p(d.getHours())}:${p(d.getMinutes())}`;
};

export const horaCompleta = (iso: string) => {
  const d = new Date(iso);
  return `${hora(iso)}:${p(d.getSeconds())}`;
};

export const fechaCorta = (iso: string) => {
  const d = new Date(iso);
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
};