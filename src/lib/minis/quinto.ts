import { simulaQuinto, soglia, categoriaCessione } from '../engine';
import { T, eur, dett, type L } from './_kit';
import { netto, durataSel, taegIn, sogliaRiga, qOggi, avvisoSoglia, ANNI_MAX, eContratto } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Rata massima e capitale della cessione del quinto', 'Maximum instalment and amount of an assignment of one fifth'),
  cta: '',
  exemple: (v) => T(l, `Esempio: Marco, ${eur(v.netto, l)} netti al mese, ${v.durata} mesi`, `Example: Marco, ${eur(v.netto, l)} net a month, ${v.durata} months`),
  inputs: [netto(l), durataSel(l), taegIn(l)],
  ensuite: eContratto(l),
  run: (v) => {
    const s = simulaQuinto(v.netto, v.durata, v.taeg);
    const cap = soglia(categoriaCessione(s.capitale), qOggi);
    return {
      head: [T(l, 'Quanto puoi ricevere (circa)', 'How much you can receive (about)'), eur(s.capitale, l)],
      alert: v.taeg > cap.soglia ? avvisoSoglia(l) : undefined,
      rows: [
        [T(l, 'Rata al mese (un quinto del netto)', 'Monthly instalment (one fifth of net pay)'), eur(s.rata, l, 2)],
        [T(l, 'Quanto ti costa (interessi e spese)', 'What it costs you (interest and charges)'), eur(s.costo, l)],
        [T(l, 'Totale che restituisci', 'Total you repay'), eur(s.totale, l)],
      ],
      note: T(l, 'È la somma che questa rata ripaga al TAEG indicato: spese e assicurazioni a tuo carico sono già dentro, perché il TAEG le contiene.', 'This is what this instalment repays at the APR entered: the charges and insurance you pay are already in, because the APR contains them.'),
      go: [T(l, 'Hai già un’offerta? Controllala →', 'Already have an offer? Check it →'), T(l, '/it/prestiti-cattivi-pagatori/', '/en/loan-offer-usury-check/')],
      details: dett(l, [sogliaRiga(s.capitale, v.taeg, l)], T(l, `La rata è al massimo un quinto dello stipendio valutato al netto delle ritenute; la durata non supera ${ANNI_MAX} anni. Con un pignoramento già in busta paga la quota cedibile si riduce: lo calcola la pagina su cessione e pignoramento.`, `The instalment is at most one fifth of pay net of deductions; the length cannot exceed ${ANNI_MAX} years. With a garnishment already on your pay the assignable share shrinks: the assignment and garnishment page works it out.`)),
      sources: T(l, 'DPR 180/1950, artt. 1, 5, 52; legge 108/1996, art. 2; decreto MEF sui tassi del trimestre.', 'Presidential Decree 180/1950, arts 1, 5, 52; Law 108/1996, art. 2; Treasury decree on the quarter’s rates.'),
    };
  },
});
