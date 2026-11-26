/** Paramètres 2026 et 2027 : `data/params-2026.json` (commun) fusionné avec `data/params/<thème>.json` (RECETTE §4). */
import core from '../../data/params-2026.json';
import { BUILD_TODAY } from '../today';
const mods = import.meta.glob<{ default: Record<string, unknown> }>('../../data/params/*.json', { eager: true });
const extra = Object.values(mods).map((m) => m.default);
type Src = { url: string; label: { it: string; en: string }; published?: string; retrieved?: string };
/** Décret MEF du trimestre en cours à la date du build (sinon le dernier publié) : les pages citent `mefCorrente`, jamais un trimestre fixe. */
const tri = core.usura.trimestri, triOra = tri.find((t) => BUILD_TODAY >= t.dal && BUILD_TODAY <= t.al) ?? tri[tri.length - 1];
type Theme = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
export const P = {
  ...Object.assign({}, ...extra.map(({ sources: _s, ...r }) => r)),
  ...core,
  sources: Object.assign({ mefCorrente: (core.sources as Record<string, Src>)[triOra.src] }, core.sources, ...extra.map((e) => (e.sources ?? {}) as Record<string, Src>)) as Record<string, Src>,
} as typeof core & Theme & { sources: Record<string, Src> };
export type Params = typeof P;
export type SourceKey = string;
