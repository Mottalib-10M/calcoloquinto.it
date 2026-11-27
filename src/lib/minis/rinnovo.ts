import { dataRinnovo, residuo, mensileDaTaeg, capitaleDaRata, moisPleins, indennizzo, quinto } from '../engine';
import { P } from '../engine/params';
import { BUILD_TODAY } from '../today';
import { T, eur, dett, EX, J, D, datum, type L } from './_kit';
import { taegIn, ANNI_MAX } from './_comuni';
import type { MiniSpec } from '../mini-types';
/** Les deux durées de l'art. 39 (mois) : la courte (quinquennio) et la longue (decennio). */
const [B, G] = P.quinto.durate_statali, R = P.quinto.rinnovo_anni as Record<string, number>;
export default (l: L): MiniSpec => ({
  title: T(l, 'Rinnovo: da quale data e quale somma resta', 'Renewal: from what date and what sum is left'),
  cta: '',
  exemple: (v) => T(l, `Esempio: cessione di ${v.durata} mesi iniziata il ${datum(D(v.inizio), l)}, rata di ${eur(v.rata, l)}`, `Example: ${v.durata}-month assignment started on ${datum(D(v.inizio), l)}, instalment of ${eur(v.rata, l)}`),
  inputs: [
    { id: 'inizio', label: T(l, 'Prima rata trattenuta il', 'First instalment deducted on'), def: J(EX.inizio_cessione), date: true, dateExemple: { joursAvant: 1732, partie: 'jours' } },
    { id: 'durata', label: T(l, 'Durata della cessione in corso', 'Length of the current assignment'), def: EX.durata, options: [B, G].map((m) => ({ value: String(m), label: T(l, `${m / 12} anni (${m} rate)`, `${m / 12} years (${m} instalments)`) })) },
    { id: 'rata', label: T(l, 'Rata attuale', 'Current instalment'), def: EX.rata_cessione, unit: '€', max: 50000 },
    taegIn(l),
    { id: 'netto', label: T(l, 'Stipendio netto di oggi', 'Net pay today'), def: EX.netto, unit: '€', max: 50000, avance: true, help: T(l, 'Il nuovo prestito si calcola sul quinto di oggi', 'The new loan is based on today’s fifth') },
  ],
  run: (v) => {
    const inizio = D(v.inizio), quando = dataRinnovo(inizio, v.durata), oggi = BUILD_TODAY;
    const pagate = Math.min(v.durata, moisPleins(inizio, oggi) + (inizio <= oggi ? 1 : 0)), restanti = v.durata - pagate;
    const i = mensileDaTaeg(v.taeg), cap0 = capitaleDaRata(v.rata, i, v.durata);
    const res = residuo(cap0, i, v.durata, pagate);
    // TUB art. 125-sexies c. 4 : jamais plus que les intérêts restants (rata × mois restants − residuo).
    const ind = indennizzo(res, restanti, v.rata * restanti - res);
    const nuovo = capitaleDaRata(quinto(v.netto), i, P.quinto.durata_max_mesi);
    return {
      head: [T(l, 'Rinnovo possibile dal', 'Renewal possible from'), datum(quando, l)],
      alert: quando <= oggi ? undefined : v.durata === B
        ? T(l, `Prima di questa data il rinnovo non è ammesso. Eccezione: puoi passare subito a una cessione di ${G / 12} anni, se è la tua prima, estinguendo quella in corso.`, `Renewal is not allowed before this date. Exception: you can move to a ${G / 12}-year assignment straight away if it is your first, paying off the current one.`)
        : T(l, 'Prima di questa data il rinnovo non è ammesso.', 'Renewal is not allowed before this date.'),
      rows: [
        [T(l, 'Quanto ricevi davvero dopo aver estinto la vecchia cessione (circa)', 'What you actually receive after paying off the old assignment (about)'), eur(Math.max(0, nuovo - res - ind), l)],
        [T(l, 'Debito residuo da estinguere', 'Remaining debt to pay off'), eur(res, l)],
        [T(l, 'Indennizzo massimo per l’estinzione anticipata', 'Maximum compensation for early repayment'), eur(ind, l)],
      ],
      // Le chiffre exact pour clore = conteggio estintivo de la banque (texte relu, details) ; DPR 180/1950 art. 39.
      ensuite: { texte: T(l, 'Chiedi alla banca della cessione in corso il conteggio estintivo: è la cifra esatta da pagare per chiuderla.', 'Ask the lender of your current assignment for the payoff statement: it is the exact sum needed to close it.') },
      note: T(l, 'Gli interessi del nuovo prestito si pagano su tutto il capitale, anche sulla parte che serve a estinguere il vecchio.', 'Interest on the new loan is paid on the whole capital, including the part that pays off the old one.'),
      go: [T(l, 'Calcola rata e costo per una somma precisa →', 'Work out instalment and cost for a precise sum →'), T(l, '/it/simulazione-cessione-quinto/', '/en/assignment-loan-simulator/')],
      details: dett(l, [
        [T(l, 'Rate già pagate (stima a oggi)', 'Instalments paid (estimate to date)'), String(pagate)],
        [T(l, `Nuova cessione di ${ANNI_MAX} anni (quinto di oggi)`, `New ${ANNI_MAX}-year assignment (today’s fifth)`), eur(nuovo, l)],
      ], T(l, `Il nuovo prestito deve servire prima di tutto a estinguere quello in corso. Se hai estinto in anticipo prima dei ${R[String(B)]} o dei ${R[String(G)]} anni, una nuova cessione è ammessa trascorso almeno ${P.quinto.rinnovo_dopo_estinzione_anni} anno dall’estinzione. Il debito residuo è stimato con lo stesso TAEG: fa fede il conteggio estintivo, il documento della banca con la cifra esatta da pagare per chiudere. Per i contratti già in corso valgono le regole sull’estinzione in vigore alla firma.`, `The new loan must first pay off the current one. If you paid off early before the ${R[String(B)]} or ${R[String(G)]} years were up, a new assignment is allowed once at least ${P.quinto.rinnovo_dopo_estinzione_anni} year has passed since the payoff. The remaining debt is estimated at the same APR: what counts is the payoff statement, the lender’s document with the exact sum needed to close. For contracts already running, the early-repayment rules in force at signing apply.`)),
      sources: T(l, 'DPR 180/1950, art. 39; Testo unico bancario, art. 125-sexies.', 'Presidential Decree 180/1950, art. 39; Consolidated Banking Act, art. 125-sexies.'),
    };
  },
});
