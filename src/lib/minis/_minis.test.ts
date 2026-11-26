import { describe, it, expect } from 'vitest';
const mods = import.meta.glob<{ default: (l: 'it' | 'en') => import('../mini-types').MiniSpec }>('./[!_]*.ts', { eager: true });
describe('mini-simulateurs', () => {
  for (const [f, m] of Object.entries(mods)) if (!f.includes('.test')) for (const l of ['it', 'en'] as const) it(`${f} ${l}`, () => {
    const s = m.default(l), v: Record<string, number> = {};
    for (const i of s.inputs) v[i.id] = i.choisir ? Number(i.options![0].value) : i.def;
    const o = s.run(v, {});
    expect(JSON.stringify(o)).not.toMatch(/NaN|undefined|Infinity/);
    expect(o.head[1]).toBeTruthy();
  });
});
