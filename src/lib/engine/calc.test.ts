import { describe, it, expect } from 'vitest';
import { P } from './params';
import * as M from './calc';

describe('usura', () => {
  it('les soglie publiées par le MEF = formule de la L. 108/1996 (T4 2026)', () => {
    expect(M.soglia('cessione_15', 3).soglia).toBeCloseTo(21.7875, 4);
    expect(M.soglia('cessione_oltre', 3).soglia).toBeCloseTo(16.35, 4);
    expect(M.soglia('mutuo_fisso', 3).soglia).toBeCloseTo(9.65, 4);
    expect(M.soglia('revolving', 3).soglia).toBeCloseTo(24.5, 4);
    expect(M.soglia('personale', 0).soglia).toBeCloseTo(18.325, 4);
  });
  it('trimestre', () => { expect(M.trimestreDi('2026-11-26')).toBe(3); expect(M.trimestreDi('2027-01-05')).toBe(-1); expect(M.trimestreCorrente('2027-01-05')).toBe(3); });
});
describe('prêt', () => {
  it('rata et capital réciproques', () => { const i = M.mensileDaTaeg(8); const r = M.rata(20000, i, 120); expect(M.capitaleDaRata(r, i, 120)).toBeCloseTo(20000, 6); });
  it('TAEG retrouvé par le TRI', () => { const r = M.rata(20000, M.mensileDaTaeg(9), 96); expect(M.taegDaFlussi(20000, r, 96)).toBeCloseTo(9, 4); });
  it('résiduel', () => { expect(M.residuo(10000, 0, 10, 4)).toBeCloseTo(6000, 6); });
});
describe('quinto', () => {
  it('art. 68 et 70', () => {
    expect(M.quinto(1900)).toBe(380);
    expect(M.cedibileConPignoramento(1900, 380)).toBeCloseTo(380, 6);
    expect(M.cedibileConPignoramento(2000, 500)).toBeCloseTo(300, 6);
    expect(M.pignorabileDopoCessione(1900, 380)).toBeCloseTo(380, 6);
    expect(M.pignorabileDopoCessione(2000, 400)).toBeCloseTo(400, 6);
    expect(M.delegaMassima(1900, 380)).toBeCloseTo(380, 6);
    expect(M.delegaMassima(1900, 380, 300)).toBeCloseTo(270, 6);
  });
  it('pension et rinnovo', () => {
    expect(M.cedibilePensione(800, 700)).toBe(100);
    expect(M.cedibilePensione(1500)).toBe(300);
    expect(M.dataRinnovo('2022-03-01', 120)).toBe('2026-03-01');
    expect(M.dataRinnovo('2022-03-01', 60)).toBe('2024-03-01');
  });
  it('indennizzo TUB 125-sexies', () => { expect(M.indennizzo(9000, 40)).toBe(0); expect(M.indennizzo(20000, 40)).toBe(200); expect(M.indennizzo(20000, 6)).toBe(100); });
});
describe('montants liés à l\'assegno sociale 2026', () => {
  it('pension impignorable et seuils incapiente', () => {
    expect(M.pensioneImpignorabile()).toBeCloseTo(1092.48, 2);
    expect(P.assegno_sociale.mensile['2026'] * 13).toBeCloseTo(P.assegno_sociale.annuo['2026'], 2);
    expect([1, 2, 3, 4, 5].map(M.sogliaIncapiente)).toEqual([10651.68, 16723.14, 21729.43, 26203.13, 30357.29]);
    expect(M.scalaIsee(6)).toBeCloseTo(3.2, 6);
  });
});
describe('INPS', () => {
  it('TAEG par âge', () => { expect(M.taegInps(120, 64)).toBe(4.14); expect(M.taegInps(12, 72)).toBe(8.26); expect(M.taegInps(60, 91)).toBeNull(); expect(M.taegInps(120, 30)).toBeNull(); });
  it('rinnovo piccolo prestito : 5 rate par année', () => { expect(M.rinnovoInps('2026-01-27', 12)).toBe('2026-05-27'); expect(M.rinnovoInps('2026-01-27', 48)).toBe('2027-08-27'); });
});
describe('CRIF et protesti', () => {
  it('dates', () => {
    expect(M.fineSegnalazione(1, '2026-05-10').fine).toBe('2027-05-10');
    expect(M.fineSegnalazione(3, '2026-05-10')).toEqual({ fine: '2029-05-10', max: '2031-05-10' });
    expect(M.preavvisoRegolare('2026-01-01', '2026-01-16')).toBe(true);
    expect(M.preavvisoRegolare('2026-01-01', '2026-01-10')).toBe(false);
    const p = M.protesto('2025-03-01', '2026-06-01');
    expect(p.pagatoInTempo).toBe(false); expect(p.riabilitazioneDal).toBe('2026-06-01'); expect(p.finoRegistro).toBe('2030-03-01');
  });
});
