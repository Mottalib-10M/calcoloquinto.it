/** Paramètres 2026 et 2027 : `data/params-2026.json` (commun) fusionné avec `data/params/<thème>.json` (RECETTE §4). */
import core from '../../data/params-2026.json';
const mods = import.meta.glob<{ default: Record<string, unknown> }>('../../data/params/*.json', { eager: true });
const extra = Object.values(mods).map((m) => m.default);
type Src = { url: string; label: { it: string; en: string }; published?: string; retrieved?: string };
type Theme = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
export const P = {
  ...Object.assign({}, ...extra.map(({ sources: _s, ...r }) => r)),
  ...core,
  sources: Object.assign({}, core.sources, ...extra.map((e) => (e.sources ?? {}) as Record<string, Src>)) as Record<string, Src>,
} as typeof core & Theme & { sources: Record<string, Src> };
export type Params = typeof P;
export type SourceKey = string;
