import { cedibilePensione, capitaleDaRata, mensileDaTaeg } from '../engine';
import { T, eur, EX, type L } from './_kit';
import { durataSel, taegIn, esclusioni, eCedibilita } from './_comuni';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto ti resta della pensione dopo la rata', 'What is left of your pension after the instalment'),
  cta: '',
  exemple: (v) => T(l, `Esempio: pensione netta di ${eur(v.netto, l)}, ${v.durata} mesi`, `Example: net pension of ${eur(v.netto, l)}, ${v.durata} months`),
  // Tour 01 : le champ « Trattamento minimo » (montant 2026 non lu sur source officielle) s'affichait à 0 € avec une alerte : retiré ;
  // la comunicazione di cedibilità de l'INPS donne la rata exacte (étape suivante).
  inputs: [
    { id: 'netto', label: T(l, 'Pensione netta mensile', 'Net monthly pension'), def: EX.pensione, unit: '€', max: 50000, help: T(l, 'Il netto del cedolino, dopo le ritenute fiscali', 'Net of tax, as on the pension slip') },
    durataSel(l),
    taegIn(l),
  ],
  ensuite: eCedibilita(l),
  run: (v) => {
    const r = cedibilePensione(v.netto), cap = capitaleDaRata(r, mensileDaTaeg(v.taeg), v.durata);
    return {
      head: [T(l, 'Pensione che ti resta ogni mese', 'Pension left each month'), eur(v.netto - r, l, 2)],
      rows: [
        [T(l, 'Rata massima al mese', 'Maximum monthly instalment'), eur(r, l, 2)],
        [T(l, 'Quanto puoi ricevere (circa)', 'How much you can receive (about)'), eur(cap, l)],
        [T(l, 'Quanto ti costa (interessi e spese)', 'What it costs you (interest and charges)'), eur(r * v.durata - cap, l)],
      ],
      note: T(l, 'Con una pensione bassa la rata può essere minore: non può far scendere la pensione sotto il trattamento minimo.', 'On a low pension the instalment may be smaller: it cannot take the pension below the minimum pension amount.'),
      go: [T(l, 'Rifai i controlli dell’INPS sul contratto →', 'Repeat the INPS checks on the contract →'), T(l, '/it/cessione-quinto-inps/', '/en/inps-assignment-checks/')],
      details: T(l, `Il calcolo usa un quinto della pensione netta. Non tutte le prestazioni si possono cedere. Per l’INPS sono esclusi: ${esclusioni(l)}. L’assicurazione sulla vita è obbligatoria: quando la paghi tu, il suo costo entra nel TAEG. Per le banche convenzionate con l’INPS il tasso massimo dipende dalla fascia di età.`, `The tool uses one fifth of the net pension. Not every benefit can be assigned. INPS excludes: ${esclusioni(l)}. Life cover is compulsory: when you pay for it, its cost is part of the APR. For lenders that signed the INPS agreement the maximum rate depends on your age band.`),
      sources: T(l, 'DPR 180/1950, art. 1; INPS, scheda «La cessione del quinto della pensione».', 'Presidential Decree 180/1950, art. 1; INPS page on pension assignment.'),
    };
  },
});
