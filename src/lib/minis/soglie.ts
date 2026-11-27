import { soglia, type Categoria } from '../engine';
import { P } from '../engine/params';
import { T, pct, pctS, num, dett, type L } from './_kit';
import { qOggi, trimLabel } from './_comuni';
import type { MiniSpec } from '../mini-types';
const CAT = Object.keys(P.usura.categorie) as Categoria[];
export default (l: L): MiniSpec => ({
  title: T(l, 'Tasso soglia per categoria e trimestre', 'Usury cap by category and quarter'),
  cta: '',
  exemple: (v) => T(l, `Esempio: ${P.usura.categorie[CAT[v.cat]][l].toLowerCase()}, ${trimLabel(v.q, l)}`, `Example: ${P.usura.categorie[CAT[v.cat]][l].toLowerCase()}, ${trimLabel(v.q, l)}`),
  inputs: [
    { id: 'cat', label: T(l, 'Tipo di finanziamento', 'Type of credit'), def: 0, options: CAT.map((c, i) => ({ value: String(i), label: P.usura.categorie[c][l] })) },
    { id: 'q', label: T(l, 'Trimestre', 'Quarter'), def: qOggi, options: P.usura.trimestri.map((_, i) => ({ value: String(i), label: trimLabel(i, l) })) },
  ],
  run: (v) => {
    const s = soglia(CAT[v.cat], v.q), U = P.usura;
    const tetto = s.tegm * U.moltiplicatore + U.punti > s.tegm + U.scarto_max; // l'écart maximal de 8 points joue (revolving)
    const t2 = pct(s.tegm / 100, l, 2);
    return {
      head: [T(l, 'Soglia di usura', 'Usury cap'), pctS(s.soglia, l)],
      rows: [
        [T(l, 'In vigore', 'In force'), `${s.trimestre.dal.split('-').reverse().join('/')} – ${s.trimestre.al.split('-').reverse().join('/')}`],
      ],
      // DL 394/2000 art. 1 : compte le seuil en vigueur au moment où le taux est convenu.
      ensuite: { texte: T(l, 'Confronta questa soglia con il TAEG scritto nella tua offerta: conta la soglia del trimestre in cui il tasso viene pattuito.', 'Compare this cap with the APR written in your offer: what counts is the cap for the quarter in which the rate is agreed.') },
      go: [T(l, 'Controlla un’offerta con i tuoi numeri →', 'Check an offer with your own figures →'), T(l, '/it/prestiti-cattivi-pagatori/', '/en/loan-offer-usury-check/')],
      details: dett(l, [
        [T(l, 'Tasso medio ufficiale (TEGM)', 'Official average rate (TEGM)'), t2],
        [T(l, 'Calcolo', 'Formula'), tetto ? T(l, `${t2} + ${num(U.scarto_max, l)} punti (differenza massima)`, `${t2} + ${num(U.scarto_max, l)} points (maximum gap)`) : T(l, `${t2} × ${num(U.moltiplicatore, l, 2)} + ${num(U.punti, l)} punti`, `${t2} × ${num(U.moltiplicatore, l, 2)} + ${num(U.punti, l)} points`)],
      ], T(l, `TEGM è il tasso effettivo globale medio: la media dei tassi, spese comprese e imposte escluse, che la Banca d’Italia rileva per ogni tipo di prestito. La soglia è questo tasso medio aumentato di un quarto, più ${num(U.punti, l)} punti; la differenza con il tasso medio non può superare ${num(U.scarto_max, l)} punti. I valori del trimestre successivo arrivano con un nuovo decreto del Ministero dell’economia.`, `TEGM is the average effective global rate: the average of rates, costs included and taxes excluded, that the Bank of Italy records for each type of loan. The cap is that average rate plus a quarter, plus ${num(U.punti, l)} points; the gap with the average cannot exceed ${num(U.scarto_max, l)} points. Figures for the next quarter come with a new decree from the Ministry of Economy and Finance.`)),
      sources: T(l, 'Legge 108/1996, art. 2, comma 4; DL 394/2000, art. 1; decreti MEF del 2026, allegato A.', 'Law 108/1996, art. 2(4); Decree-Law 394/2000, art. 1; 2026 Treasury decrees, annex A.'),
    };
  },
});
