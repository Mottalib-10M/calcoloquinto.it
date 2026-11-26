/** Dates ISO (AAAA-MM-JJ) en jours UTC : pas de fuseau, pas d'heure. */
const MS = 86400000;
export type ISO = string;
export const jour = (iso: ISO): number => Math.round(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)) / MS);
export const iso = (j: number): ISO => new Date(j * MS).toISOString().slice(0, 10);
export const addDays = (d: ISO, n: number): ISO => iso(jour(d) + n);
/** Même quantième n mois plus tard ; ramené au dernier jour du mois s'il n'existe pas (31 → 30). */
export function addMonths(d: ISO, n: number): ISO {
  const y = +d.slice(0, 4), m = +d.slice(5, 7) - 1 + n, day = +d.slice(8, 10);
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(day, last))).toISOString().slice(0, 10);
}
/** Mois entiers écoulés de `von` à `bis`. */
export function moisPleins(von: ISO, bis: ISO): number { let n = 0; while (addMonths(von, n + 1) <= bis) n++; return n; }
