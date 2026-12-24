// Bascule de trimestre (2026-12-24) : sans décret saisi pour la date, le libellé le dit.
import { describe, it, expect } from 'vitest';
import { trim } from './trimestre-testo';
import * as M from './engine';
import { inAttesa, trimLabel } from './minis/_comuni';
describe('trimestre sans décret saisi', () => {
  it('4e trimestre 2026 : en cours jusqu’au 31/12, « ultimo decreto pubblicato » ensuite', () => {
    expect(inAttesa('2026-12-31')).toBe(false); expect(inAttesa('2027-01-01')).toBe(true);
    expect(trimLabel(3, 'it', '2026-12-24')).toBe('4° trimestre 2026');
    expect(trimLabel(3, 'it', '2027-01-01')).toBe('4° trimestre 2026, ultimo decreto pubblicato');
    expect(trimLabel(0, 'en', '2027-01-01')).toBe('Q1 2026');
  });
  it('les phrases « in questo trimestre » suivent la même date', () => {
    const f = (today: string) => trim({ M, today } as Parameters<typeof trim>[0], 'in questo trimestre', 'nell’ultimo trimestre pubblicato');
    expect(f('2026-12-31')).toBe('in questo trimestre'); expect(f('2027-01-01')).toBe('nell’ultimo trimestre pubblicato');
  });
});
