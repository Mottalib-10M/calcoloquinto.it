/** Cessione del quinto della pensione : rata, capitale, pensione che resta (DPR 180/1950 art. 1 ; scheda INPS ; c.p.c. art. 545). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const PE = (H: Helpers) => H.P.exemple.valeurs.pensione;
const TG = (H: Helpers) => H.M.soglia('cessione_oltre', H.M.trimestreCorrente(H.today)).tegm;
const R = (H: Helpers) => H.M.cedibilePensione(PE(H));
const cap = (H: Helpers, m: number) => H.M.capitaleDaRata(R(H), H.M.mensileDaTaeg(TG(H)), m);
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Durata' : 'Length', it ? 'Capitale ottenibile' : 'Amount you can borrow', it ? 'Totale restituito' : 'Total repaid'],
  [3, 5, 7, 10].map((a) => [it ? `${a} anni` : `${a} years`, H.eur(cap(H, a * 12)), H.eur(R(H) * a * 12)]),
  it ? `Pensione netta di ${H.eur(PE(H))}, rata di ${H.eur(R(H), 2)}, TAEG ${H.pct(TG(H) / 100, 2)}` : `Net pension of ${H.eur(PE(H))}, instalment of ${H.eur(R(H), 2)}, APR ${H.pct(TG(H) / 100, 2)}`, ['l', 'r', 'r']);
export default defineGuide({
  id: 'cessione-quinto-pensionati', group: 'quinto', order: 2, tool: 'mini', mini: 'pensione',
  related: ['cessione-quinto-inps', 'simulazione-cessione-quinto', 'tassi-di-usura', 'rinnovo-cessione-quinto'],
  sources: ['dpr180_1', 'inpsCessione', 'cpc545', 'inpsAssegno'],
  it: {
    slug: 'cessione-quinto-pensionati', nav: 'Quinto della pensione', card: 'Rata massima, somma ottenibile e pensione che ti resta dopo la cessione.',
    title: 'Cessione del quinto per pensionati 2026: quanto ti resta',
    description: 'Cessione del quinto per pensionati: dalla pensione netta calcola la rata massima, la somma che puoi ottenere e la pensione che ti resta dopo la trattenuta.',
    h1: 'Cessione del quinto per pensionati: la pensione che ti resta',
    intro: 'Nella cessione del quinto per pensionati la rata viene trattenuta dall’INPS prima che la pensione arrivi sul conto. Qui calcoli quanto puoi cedere, quanto ottieni e soprattutto quanto ti resta per vivere ogni mese.',
    resume: (H) => `Chi riceve una pensione può cederne al massimo un quinto, per un periodo che non supera dieci anni. La regola sta nell’articolo 1 del DPR 180 del 1950: il quinto si calcola sulla pensione netta, cioè dopo le ritenute fiscali, e la pensione non può scendere sotto l’importo del trattamento minimo. Per questo, con una pensione bassa, la rata può essere inferiore al quinto pieno. Prendiamo Marco quando andrà in pensione: con ${H.eur(PE(H))} netti al mese il quinto vale ${H.eur(R(H), 2)} e gli restano ${H.eur(PE(H) - R(H), 2)}. In dieci anni, al TAEG medio delle cessioni di questo trimestre (${H.pct(TG(H) / 100, 2)}), quella rata finanzia circa ${H.eur(cap(H, 120))}. La polizza vita è obbligatoria e il suo costo entra nel TAEG. Non tutte le prestazioni si possono cedere: l’assegno sociale, le prestazioni di invalidità civile e le pensioni integrate al minimo sono escluse. L’età alla fine del prestito pesa sulla decisione della banca e sul costo dell’assicurazione.`,
    faqs: (H) => [
      { q: 'La pensione di invalidità civile si può cedere?', a: 'No. Le prestazioni di invalidità civile non si possono cedere, e lo stesso vale per l’assegno sociale e per le pensioni integrate al minimo. L’INPS lo verifica prima di applicare la trattenuta. Per le altre pensioni valgono i due limiti di legge: la rata non supera il quinto del netto e la pensione non scende sotto il trattamento minimo.' },
      { q: 'Che cosa succede alla cessione della pensione se il pensionato muore?', a: 'Per questo la legge rende obbligatoria l’assicurazione sulla vita: in caso di morte la polizza copre il debito residuo verso chi ha prestato. Il premio è uno dei costi del contratto e, quando lo paghi tu, deve comparire nel TAEG. Confronta sempre il TAEG, non il solo tasso nominale.' },
      { q: 'Perché il calcolatore chiede il trattamento minimo?', a: `La pensione che ti resta dopo la rata non può scendere sotto il trattamento minimo dell’anno, l’importo che l’INPS indica ogni anno. Se lo inserisci, il calcolatore abbassa la rata quando serve. Se lo lasci a zero, usa il quinto pieno: va bene per pensioni come quella di Marco, ${H.eur(PE(H))}, ma può sovrastimare la rata su una pensione bassa.` },
      { q: 'Un creditore può pignorare la pensione oltre la cessione?', a: `Sì, ma con un limite diverso dallo stipendio. Per il codice di procedura civile resta intoccabile il doppio dell’assegno sociale, con un minimo di mille euro: nel ${H.P.year} sono ${H.eur(H.M.pensioneImpignorabile(), 2)}. Sul resto si pignora un quinto. Sulla pensione di Marco il pignoramento possibile sarebbe ${H.eur(H.M.pensionePignorabile(PE(H)), 2)} al mese.` },
    ],
    body: (H) => `
<h2>Cessione del quinto per pensionati: le regole</h2>
<p>La base è ${H.src('dpr180_1')}: quinto della pensione netta di ritenute fiscali, durata massima di dieci anni, assicurazione sulla vita obbligatoria e salvezza dell’importo corrispondente al trattamento minimo. L’INPS applica la trattenuta solo dopo aver controllato il contratto e riporta le esclusioni nella sua scheda ${H.src('inpsCessione')}. I controlli sono spiegati nella pagina ${H.a('cessione-quinto-inps', 'sulle verifiche dell’INPS')}.</p>
<h2>Quanto vale la stessa rata su durate diverse</h2>
<p>La rata massima non cambia con la durata: cambia la somma che finanzia. Con la pensione di Marco e il TAEG medio del trimestre, ecco il confronto. Più anni portano più capitale, ma anche più interessi, e l’età a fine prestito sale.</p>
${tab(H, true)}
<h2>Pensione, pignoramento e conto corrente</h2>
<p>Per ${H.src('cpc545')} la pensione è protetta fino al doppio dell’assegno sociale, con un minimo di mille euro; l’assegno sociale del ${H.P.year} è ${H.eur(H.P.assegno_sociale.mensile['2026'], 2)} al mese (${H.src('inpsAssegno')}). Le somme già accreditate sul conto prima del pignoramento si possono pignorare solo per la parte oltre il triplo dell’assegno sociale. Per vedere la rata di una somma precisa usa ${H.a('simulazione-cessione-quinto', 'la simulazione per importo')}.</p>`,
  },
  en: {
    slug: 'pension-assignment', nav: 'Pension assignment', card: 'Maximum instalment, amount you can raise and pension left after the deduction.',
    title: 'Pension assignment for retirees 2026: what you keep monthly',
    description: 'Pension assignment in Italy: from your net pension work out the maximum instalment, the amount you can raise and the pension left after the INPS deduction.',
    h1: 'Pension assignment for retirees: the pension you keep',
    intro: 'In a pension assignment (cessione del quinto della pensione) for retirees, INPS deducts the instalment before the pension reaches your account. Here you work out how much you can assign, how much you get and, above all, what you keep to live on.',
    resume: (H) => `Anyone drawing an Italian pension can assign at most one fifth of it, for no longer than ten years. The rule is in article 1 of Presidential Decree 180 of 1950: the fifth is worked out on the net pension, after tax, and the pension cannot fall below the amount of the minimum pension (trattamento minimo). So on a small pension the instalment can be below the full fifth. Take Marco once he retires: on ${H.eur(PE(H))} net a month his fifth is ${H.eur(R(H), 2)} and he keeps ${H.eur(PE(H) - R(H), 2)}. Over ten years, at this quarter’s average APR for assignments (${H.pct(TG(H) / 100, 2)}), that instalment funds about ${H.eur(cap(H, 120))}. Life cover is compulsory and its cost is part of the APR. Not every benefit can be assigned: the social allowance, civil disability benefits and pensions topped up to the minimum are excluded. Your age at the end of the loan weighs on the lender’s decision and on the cost of the cover.`,
    faqs: (H) => [
      { q: 'Can a civil disability pension be assigned?', a: 'No. Civil disability benefits cannot be assigned, and the same goes for the social allowance and for pensions topped up to the minimum. INPS checks this before it starts the deduction. For other pensions the two legal limits apply: the instalment stays within one fifth of the net amount and the pension does not fall below the minimum.' },
      { q: 'What happens to a pension assignment if the pensioner dies?', a: 'That is why the law makes life cover compulsory: on death the policy pays off the remaining debt owed to the lender. The premium is one of the contract costs and, when you pay it, it must be included in the APR (TAEG). Always compare the APR, not the nominal rate (TAN) alone.' },
      { q: 'Why does the calculator ask for the minimum pension?', a: `The pension left after the instalment cannot fall below the minimum pension for the year, an amount INPS sets each year. If you enter it, the calculator lowers the instalment when needed. If you leave it at zero, it uses the full fifth: fine for a pension like Marco’s, ${H.eur(PE(H))}, but it may overstate the instalment on a small pension.` },
      { q: 'Can a creditor garnish my pension on top of the assignment?', a: `Yes, but with a different limit from salaries. Under the Code of Civil Procedure twice the social allowance stays untouchable, with a floor of one thousand euros: in ${H.P.year} that is ${H.eur(H.M.pensioneImpignorabile(), 2)}. One fifth of the rest can be garnished. On Marco’s pension a garnishment could take ${H.eur(H.M.pensionePignorabile(PE(H)), 2)} a month.` },
    ],
    body: (H) => `
<h2>Pension assignment for retirees: the rules</h2>
<p>The basis is ${H.src('dpr180_1')}: one fifth of the pension net of tax, ten years at most, compulsory life cover and protection of the amount matching the minimum pension. INPS only starts the deduction after checking the contract and lists the exclusions on its page ${H.src('inpsCessione')}. The checks are explained on the page ${H.a('cessione-quinto-inps', 'about the INPS checks')}.</p>
<h2>What the same instalment is worth over different terms</h2>
<p>The maximum instalment does not change with the term: the amount it funds does. Using Marco’s pension and the quarter’s average APR, here is the comparison. More years bring more capital, but also more interest, and your age at the end of the loan goes up.</p>
${tab(H, false)}
<h2>Pension, garnishment and your bank account</h2>
<p>Under ${H.src('cpc545')} a pension is protected up to twice the social allowance, with a floor of one thousand euros; the social allowance for ${H.P.year} is ${H.eur(H.P.assegno_sociale.mensile['2026'], 2)} a month (${H.src('inpsAssegno')}). Money already paid into your account before the garnishment can be garnished only above three times the social allowance. To see the instalment for a precise sum, use ${H.a('simulazione-cessione-quinto', 'the simulation by amount')}.</p>`,
  },
});
