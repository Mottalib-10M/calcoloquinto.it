/** Cessione del quinto della pensione : rata, capitale, pensione che resta (DPR 180/1950 art. 1 ; scheda INPS ; c.p.c. art. 545). */
import { defineGuide, type Helpers } from '../lib/guide-types';
import { esclusioni } from '../lib/minis/_comuni';
import { trim } from '../lib/trimestre-testo';
const PE = (H: Helpers) => H.P.exemple.valeurs.pensione;
const TG = (H: Helpers) => H.M.soglia('cessione_oltre', H.M.trimestreCorrente(H.today)).tegm;
const R = (H: Helpers) => H.M.cedibilePensione(PE(H));
const cap = (H: Helpers, m: number) => H.M.capitaleDaRata(R(H), H.M.mensileDaTaeg(TG(H)), m);
/** Durée maximale (mois, années) ; c.p.c. 545 : multiples de l'assegno sociale et minimum absolu. */
const MAX = (H: Helpers) => H.P.quinto.durata_max_mesi;
const A = (H: Helpers) => H.num(MAX(H) / 12);
const K2 = (H: Helpers) => H.num(H.P.pignoramento.pensione_multiplo_assegno);
const K3 = (H: Helpers) => H.num(H.P.pignoramento.conto_multiplo_assegno);
const MINIMO = (H: Helpers) => H.eur(H.P.pignoramento.pensione_minimo_assoluto);
const ASSEGNO = (H: Helpers) => H.M.assegnoMensile(H.P.year);
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Durata' : 'Length', it ? 'Capitale che la rata ripaga' : 'Amount the instalment repays', it ? 'Totale restituito' : 'Total repaid'],
  [3, 5, 7, MAX(H) / 12].map((a) => [it ? `${a} anni` : `${a} years`, H.eur(cap(H, a * 12)), H.eur(R(H) * a * 12)]),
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
    intro: 'Nella cessione del quinto per pensionati la rata viene trattenuta dall’INPS prima che la pensione arrivi sul conto. Qui calcoli la rata massima, la somma che quella rata ripaga e soprattutto quanto ti resta per vivere ogni mese.',
    resume: (H) => `Chi riceve una pensione può cederne al massimo un quinto, per un periodo che non supera ${A(H)} anni. La regola sta nell’articolo 1 del DPR 180 del 1950: il quinto si calcola sulla pensione netta, cioè dopo le ritenute fiscali, e resta salvo l’importo del trattamento minimo. Per questo, con una pensione bassa, la rata può essere inferiore al quinto pieno. <!--ex-->Prendiamo Marco quando andrà in pensione: con ${H.eur(PE(H))} netti al mese il quinto vale ${H.eur(R(H), 2)} e gli restano ${H.eur(PE(H) - R(H), 2)}. In ${A(H)} anni, al tasso medio delle cessioni ${trim(H, 'pubblicato per questo trimestre', 'pubblicato per l’ultimo trimestre con decreto')} (${H.pct(TG(H) / 100, 2)}), quella rata ripaga circa ${H.eur(cap(H, MAX(H)))}.<!--/ex--> L’assicurazione sulla vita è obbligatoria e il suo costo, quando lo paghi tu, entra nel TAEG. Non tutte le prestazioni si possono cedere: per l’INPS sono esclusi ${esclusioni('it')}. Per le banche convenzionate con l’INPS il tasso massimo dipende dalla fascia di età di chi chiede il prestito.`,
    faqs: (H) => [
      { q: 'La pensione di invalidità civile si può cedere?', a: 'No. Nella scheda dell’INPS le invalidità civili sono tra le prestazioni escluse, insieme ad assegni e pensioni sociali, assegni per l’assistenza ai pensionati per inabilità, assegni di sostegno al reddito, assegni al nucleo familiare, prestazioni di esodo e APE Sociale; non si cedono nemmeno le pensioni integrate al minimo. Per le altre pensioni valgono i due limiti di legge: la rata non supera il quinto del netto e resta salvo il trattamento minimo.' },
      { q: 'Che cosa succede alla cessione della pensione se il pensionato muore?', a: 'L’articolo 1 del DPR 180 del 1950 vuole che il prestito abbia la garanzia di un’assicurazione sulla vita, che assicuri il recupero del credito residuo in caso di morte di chi ha preso il prestito. Il premio è uno dei costi del contratto e, quando lo paghi tu, deve comparire nel TAEG: per questo il TAEG dice più del solo tasso nominale.' },
      { q: 'Perché il calcolatore chiede il trattamento minimo?', a: `La legge fa salvo l’importo del trattamento minimo: la pensione che resta dopo la rata non può scendere sotto quella cifra, fissata ogni anno per legge. Se la inserisci, il calcolatore abbassa la rata quando serve. Se la lasci a zero, usa il quinto pieno: va bene per pensioni come quella di Marco, ${H.eur(PE(H))}, ma può sovrastimare la rata su una pensione bassa.` },
      { q: 'Un creditore può pignorare la pensione oltre la cessione?', a: `Sì, ma con un limite diverso dallo stipendio. Per il codice di procedura civile non si può pignorare una somma pari a ${K2(H)} volte l’assegno sociale mensile, con un minimo di ${MINIMO(H)}: nel ${H.P.year} sono ${H.eur(H.M.pensioneImpignorabile(), 2)}. Sulla parte che eccede, un credito ordinario pignora un quinto. Sulla pensione di Marco il pignoramento possibile sarebbe ${H.eur(H.M.pensionePignorabile(PE(H)), 2)} al mese.` },
    ],
    body: (H) => `
<h2>Cessione del quinto per pensionati: le regole</h2>
<p>La base è ${H.src('dpr180_1')}: quinto della pensione netta di ritenute fiscali, durata massima di ${A(H)} anni, assicurazione sulla vita obbligatoria e salvezza dell’importo corrispondente al trattamento minimo. L’INPS verifica il contratto prima di stabilire il piano di trattenute e riporta le prestazioni escluse nella sua scheda ${H.src('inpsCessione')}; il quinto si calcola sul cumulo delle pensioni, se sono liquidate dallo stesso sistema pensionistico. Le verifiche sono spiegate nella pagina ${H.a('cessione-quinto-inps', 'sui controlli dell’INPS')}.</p>
<h2>Quanto vale la stessa rata su durate diverse</h2>
<p>La rata massima non cambia con la durata: cambia la somma che ripaga. Con la pensione di Marco e il tasso medio pubblicato per il trimestre, ecco il confronto. Più anni portano più capitale, ma anche più interessi, e l’età a fine prestito sale.</p>
${tab(H, true)}
<h2>Pensione, pignoramento e conto corrente</h2>
<p>Per ${H.src('cpc545')} la pensione non si può pignorare fino a ${K2(H)} volte l’assegno sociale mensile, con un minimo di ${MINIMO(H)}; l’assegno sociale del ${H.P.year} è ${H.eur(ASSEGNO(H), 2)} al mese (${H.src('inpsAssegno')}). Le somme già accreditate sul conto prima del pignoramento si possono pignorare solo per la parte oltre ${K3(H)} volte l’assegno sociale. La rata e il costo di una somma precisa sono nella pagina con ${H.a('simulazione-cessione-quinto', 'la simulazione per importo')}.</p>`,
  },
  en: {
    slug: 'pension-assignment', nav: 'Pension assignment', card: 'Maximum instalment, amount you can raise and pension left after the deduction.',
    title: 'Pension assignment for retirees 2026: what you keep monthly',
    description: 'Pension assignment in Italy: from your net pension work out the maximum instalment, the amount you can raise and the pension left after the INPS deduction.',
    h1: 'Pension assignment for retirees: the pension you keep',
    intro: 'In a pension assignment (cessione del quinto della pensione) for retirees, INPS deducts the instalment before the pension reaches your account. Here you work out the maximum instalment, the sum it repays and, above all, what you keep to live on.',
    resume: (H) => `Anyone drawing an Italian pension can assign at most one fifth of it, for no longer than ${A(H)} years. The rule is in article 1 of Presidential Decree 180 of 1950: the fifth is worked out on the net pension, after tax, and the amount of the minimum pension (trattamento minimo) is protected. So on a small pension the instalment can be below the full fifth. <!--ex-->Take Marco once he retires: on ${H.eur(PE(H))} net a month his fifth is ${H.eur(R(H), 2)} and he keeps ${H.eur(PE(H) - R(H), 2)}. Over ${A(H)} years, at the average rate for assignments published ${trim(H, 'for this quarter', 'for the latest quarter with a decree')} (${H.pct(TG(H) / 100, 2)}), that instalment repays about ${H.eur(cap(H, MAX(H)))}.<!--/ex--> Life cover is compulsory and its cost, when you pay it, is part of the APR. Not every benefit can be assigned: INPS excludes ${esclusioni('en')}. For lenders that have signed the INPS agreement the maximum rate depends on the borrower’s age band.`,
    faqs: (H) => [
      { q: 'Can a civil disability pension be assigned?', a: 'No. On the INPS page civil disability benefits are among the excluded benefits, together with social allowances and social pensions, care allowances for pensioners unable to work, income-support allowances, family allowances, early-exit benefits and APE Sociale; pensions topped up to the minimum cannot be assigned either. For other pensions the two legal limits apply: the instalment stays within one fifth of the net amount and the minimum pension is protected.' },
      { q: 'What happens to a pension assignment if the pensioner dies?', a: 'Article 1 of Presidential Decree 180 of 1950 requires the loan to be backed by life insurance that secures recovery of the remaining credit if the borrower dies. The premium is one of the contract costs and, when you pay it, it must be included in the APR (TAEG): that is why the APR tells you more than the nominal rate (TAN) alone.' },
      { q: 'Why does the calculator ask for the minimum pension?', a: `The law protects the amount of the minimum pension: the pension left after the instalment cannot fall below that figure, which is set by law each year. If you enter it, the calculator lowers the instalment when needed. If you leave it at zero, it uses the full fifth: fine for a pension like Marco’s, ${H.eur(PE(H))}, but it may overstate the instalment on a small pension.` },
      { q: 'Can a creditor garnish my pension on top of the assignment?', a: `Yes, but with a different limit from salaries. Under the Code of Civil Procedure a sum equal to ${K2(H)} times the monthly social allowance cannot be garnished, with a floor of ${MINIMO(H)}: in ${H.P.year} that is ${H.eur(H.M.pensioneImpignorabile(), 2)}. On the part above it, an ordinary debt can garnish one fifth. On Marco’s pension a garnishment could take ${H.eur(H.M.pensionePignorabile(PE(H)), 2)} a month.` },
    ],
    body: (H) => `
<h2>Pension assignment for retirees: the rules</h2>
<p>The basis is ${H.src('dpr180_1')}: one fifth of the pension net of tax, ${A(H)} years at most, compulsory life cover and protection of the amount matching the minimum pension. INPS checks the contract before it sets up the deduction plan and lists the excluded benefits on its page ${H.src('inpsCessione')}; the fifth is worked out on all your pensions together when they are paid by the same pension system. The checks are explained on the page ${H.a('cessione-quinto-inps', 'about the INPS checks')}.</p>
<h2>What the same instalment is worth over different terms</h2>
<p>The maximum instalment does not change with the term: the sum it repays does. Using Marco’s pension and the average rate published for the quarter, here is the comparison. More years bring more capital, but also more interest, and your age at the end of the loan goes up.</p>
${tab(H, false)}
<h2>Pension, garnishment and your bank account</h2>
<p>Under ${H.src('cpc545')} a pension cannot be garnished up to ${K2(H)} times the monthly social allowance, with a floor of ${MINIMO(H)}; the social allowance for ${H.P.year} is ${H.eur(ASSEGNO(H), 2)} a month (${H.src('inpsAssegno')}). Money already paid into your account before the garnishment can be garnished only above ${K3(H)} times the social allowance. The instalment and cost of a precise sum are on the page with ${H.a('simulazione-cessione-quinto', 'the simulation by amount')}.</p>`,
  },
});
