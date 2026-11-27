import { quinto, capitaleDaRata, mensileDaTaeg } from '../engine';
import { P } from '../engine/params';
import { T, eur, dett, type L } from './_kit';
import { netto, taegIn, eContratto } from './_comuni';
import type { MiniSpec } from '../mini-types';
/** Les deux durées de l'art. 6 (mois) et les délais de rinnovo de l'art. 39 (années). */
const [B, G] = P.quinto.durate_statali, R = P.quinto.rinnovo_anni as Record<string, number>;
export default (l: L): MiniSpec => ({
  title: T(l, `Cessione di ${B / 12} o di ${G / 12} anni: il confronto`, `${B / 12}-year or ${G / 12}-year assignment compared`),
  cta: '',
  exemple: (v) => T(l, `Esempio: dipendente dello Stato con ${eur(v.netto, l)} netti`, `Example: state employee on ${eur(v.netto, l)} net`),
  inputs: [netto(l), taegIn(l)],
  ensuite: eContratto(l),
  run: (v) => {
    const r = quinto(v.netto), i = mensileDaTaeg(v.taeg);
    const cB = capitaleDaRata(r, i, B), cG = capitaleDaRata(r, i, G);
    return {
      head: [T(l, `Costo in più con ${G / 12} anni`, `Extra cost over ${G / 12} years`), eur((r * G - cG) - (r * B - cB), l)],
      rows: [
        [T(l, `Quanto puoi ricevere in ${B / 12} anni (circa)`, `How much you can receive over ${B / 12} years (about)`), eur(cB, l)],
        [T(l, `Quanto puoi ricevere in ${G / 12} anni (circa)`, `How much you can receive over ${G / 12} years (about)`), eur(cG, l)],
        [T(l, 'Rata al mese (uguale nei due casi)', 'Monthly instalment (same in both)'), eur(r, l, 2)],
      ],
      note: T(l, 'Con la durata lunga la rata è la stessa ma le rate sono il doppio: il costo cresce più del capitale.', 'On the long term the instalment is the same but there are twice as many: the cost grows faster than the amount.'),
      go: [T(l, 'Calcola la data del rinnovo →', 'Work out the renewal date →'), T(l, '/it/rinnovo-cessione-quinto/', '/en/renewing-an-assignment/')],
      details: dett(l, [
        [T(l, `Costo in ${B / 12} anni`, `Cost over ${B / 12} years`), eur(r * B - cB, l)],
        [T(l, `Costo in ${G / 12} anni`, `Cost over ${G / 12} years`), eur(r * G - cG, l)],
      ], T(l, `Per i dipendenti delle amministrazioni dello Stato la legge prevede durate di ${B / 12} o di ${G / 12} anni, salvo casi particolari. Una nuova cessione è ammessa dopo ${R[String(B)]} anni dall’inizio di quella di ${B / 12} anni, dopo ${R[String(G)]} dall’inizio di quella di ${G / 12}. Il calcolo usa lo stesso TAEG sulle due durate.`, `For employees of state administrations the law provides for terms of ${B / 12} or ${G / 12} years, with some special cases. A new assignment is allowed ${R[String(B)]} years after the start of a ${B / 12}-year one, ${R[String(G)]} after the start of a ${G / 12}-year one. The tool uses the same APR on both terms.`)),
      sources: T(l, 'DPR 180/1950, artt. 5, 6 (durate; casi particolari: artt. 13 e 23), 39.', 'Presidential Decree 180/1950, arts 5, 6 (terms; special cases: arts 13 and 23), 39.'),
    };
  },
});
