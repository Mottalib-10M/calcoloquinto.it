/** Prestito per dipendenti pubblici : costo del pluriennale INPS (TAEG per età) e della cessione in banca (TAEG inserito). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const V = (H: Helpers) => H.P.exemple.valeurs;
type Dur = Parameters<Helpers['M']['pluriennale']>[1];
const DIECI = (12 * 10) as Dur;
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const TB = (H: Helpers) => H.M.soglia('cessione_oltre', Q(H)).tegm;
const C = (H: Helpers, d: Dur) => {
  const ti = H.M.taegInps(d, Math.ceil(V(H).eta + d / 12)) ?? 0;
  const ri = H.M.rata(V(H).importo, H.M.mensileDaTaeg(ti), d), rb = H.M.rata(V(H).importo, H.M.mensileDaTaeg(TB(H)), d);
  return { ti, ri, rb, diff: (rb - ri) * d };
};
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Durata' : 'Term', 'TAEG INPS', it ? 'Rata INPS' : 'INPS instalment', it ? 'TAEG banca' : 'Bank APR', it ? 'Rata banca' : 'Bank instalment', it ? 'Differenza totale' : 'Total difference'],
  ([60, DIECI] as Dur[]).map((d) => { const c = C(H, d); return [it ? `${d / 12} anni` : `${d / 12} years`, H.pct(c.ti / 100, 2), H.eur(c.ri, 2), H.pct(TB(H) / 100, 2), H.eur(c.rb, 2), H.eur(c.diff)]; }),
  it ? `Marco, ${V(H).eta} anni, ${H.eur(V(H).importo)}; TAEG banca = tasso medio delle cessioni oltre quindicimila euro del trimestre` : `Marco, ${V(H).eta}, ${H.eur(V(H).importo)}; bank APR = average rate for assignments above fifteen thousand euros this quarter`,
  ['l', 'r', 'r', 'r', 'r', 'r']);
const srcQ = (H: Helpers) => H.src(H.P.usura.trimestri[Q(H)].src as 'mef2026q4');
export default defineGuide({
  id: 'prestito-dipendenti-pubblici', group: 'inps', order: 19, tool: 'mini', mini: 'confrontoInps',
  related: ['prestito-pluriennale-inps', 'cessione-quinto-dipendenti-pubblici', 'tassi-di-usura', 'piccolo-prestito-inps'],
  sources: ['inpsPluriennale', 'inpsTaeg', 'dpr180_6', 'mef2026q4'],
  it: {
    slug: 'prestito-dipendenti-pubblici', nav: 'INPS o banca', card: 'Quanto costa lo stesso prestito con l’INPS e con una cessione in banca.',
    title: 'Prestito dipendenti pubblici 2026: costo INPS e banca',
    description: 'Prestito per dipendenti pubblici: inserisci importo, durata, età e TAEG della banca e vedi rata e totale del prestito INPS e della cessione, e la differenza.',
    h1: 'Prestito per dipendenti pubblici: INPS e banca a confronto',
    intro: 'Un prestito per dipendenti pubblici può venire dall’INPS o da una banca con la cessione del quinto. Il calcolo mette i due costi fianco a fianco sullo stesso importo.',
    resume: (H) => `Chi lavora nella pubblica amministrazione ha due strade per un prestito rimborsato con trattenuta sullo stipendio. La prima è il prestito pluriennale dell’INPS, riservato agli iscritti alla Gestione unitaria delle prestazioni creditizie e sociali e al Fondo credito ex IPOST, concesso per una finalità prevista dal regolamento e documentata, con un TAEG fissato da una tabella che dipende dall’età alla scadenza. La seconda è la cessione del quinto con una banca o una finanziaria, aperta anche a chi non è iscritto e senza finalità da indicare, con il TAEG scritto nel preventivo e che non può superare la soglia di usura del trimestre. Il calcolatore prende lo stesso importo e la stessa durata e calcola le due rate dai due TAEG. Per Marco, ${H.eur(V(H).importo)} in dieci anni, il TAEG INPS è del ${H.pct(C(H, DIECI).ti / 100, 2)}; con il tasso medio delle cessioni del trimestre, del ${H.pct(TB(H) / 100, 2)}, la cessione costa ${H.eur(C(H, DIECI).diff)} in più sull’intera durata.`,
    faqs: (H) => [
      { q: 'Quale TAEG della banca devo inserire nel confronto con l’INPS?', a: 'Quello scritto nel preventivo che ti ha dato la banca o la finanziaria, nel modulo informativo chiamato SECCI. Il calcolatore parte dal tasso medio delle cessioni oltre quindicimila euro rilevato nel trimestre, che è solo un riferimento: un’offerta reale può essere più alta o più bassa, e il confronto vale solo con il tuo numero.' },
      { q: 'Il confronto INPS e banca tiene conto delle spese e dell’assicurazione?', a: 'Sì, perché usa due TAEG e non due tassi nominali. Il TAEG INPS comprende le spese di amministrazione e il premio del Fondo rischi; per la cessione inserisci il TAEG del preventivo, che riassume in un solo tasso interessi e costi, comprese le coperture assicurative richieste dal DPR 180/1950. Una spesa che il preventivo lascia fuori dal TAEG il calcolatore non la vede.' },
      { q: 'Posso avere insieme un pluriennale INPS e una cessione in banca?', a: `La cessione e il pluriennale INPS pesano entrambi sullo stipendio, e il pluriennale richiede una rata entro il quinto del netto. Le regole sui limiti complessivi delle trattenute sono quelle della cessione e della delega di pagamento: vedi la pagina sulla ${H.a('cessione-quinto-dipendenti-pubblici', 'cessione del quinto per i dipendenti pubblici')}.` },
      { q: 'Perché il risparmio cambia con la mia età?', a: 'Il TAEG della cessione nel calcolatore è quello che inserisci e non dipende dall’età. Il TAEG INPS invece sale con l’età che avrai all’ultima rata, perché cresce il premio del Fondo rischi. Più si è avanti con gli anni, più la differenza fra le due strade si riduce, a parità di importo, durata e offerta della banca.' },
    ],
    body: (H) => `
<h2>Come si calcola il costo del prestito per dipendenti pubblici</h2>
<p>Il calcolatore legge il TAEG INPS dalla tabella ufficiale (${H.src('inpsTaeg')}) per la durata e per l’età alla scadenza, poi calcola la rata INPS e la rata della banca sullo stesso importo, ciascuna con il proprio TAEG trasformato in tasso mensile. Moltiplica ogni rata per il numero di mesi e mostra la differenza fra i due totali. Il TAEG della banca di partenza è il tasso medio delle cessioni oltre quindicimila euro pubblicato nel decreto del trimestre (${srcQ(H)}).</p>
${tab(H, true)}
<h2>Le condizioni di accesso, non solo il costo</h2>
<p>Il pluriennale INPS è riservato agli iscritti alla Gestione unitaria o al Fondo credito ex IPOST, dura cinque o dieci anni e richiede una delle finalità previste dal regolamento, con i documenti della spesa (${H.src('inpsPluriennale')}); la rata non può superare il quinto. La cessione in banca non chiede finalità; per i dipendenti dello Stato dura cinque o dieci anni (${H.src('dpr180_6')}) e il TAEG non può superare la soglia di usura, che trovi nella pagina sui ${H.a('tassi-di-usura', 'tassi di usura')}. Il calcolatore mostra quanto costa ciascuna strada: la scelta dipende anche da questi requisiti.</p>
<h2>Importi piccoli</h2>
<p>Se ti servono da una a quattro mensilità, l’INPS ha anche il ${H.a('piccolo-prestito-inps', 'piccolo prestito')}, in 12–48 rate e senza confronto diretto in questa pagina.</p>`,
  },
  en: {
    slug: 'public-employee-loan-compare', nav: 'INPS or bank', card: 'What the same loan costs from INPS and through a bank salary assignment.',
    title: 'Public employee loan Italy 2026: INPS and bank cost',
    description: 'Public employee loan in Italy: enter amount, term, age and the bank’s APR to see instalment and total of the INPS loan and of a bank assignment, and the gap.',
    h1: 'Public employee loan: INPS and bank side by side',
    intro: 'A public employee loan in Italy can come from INPS or from a bank through salary assignment (cessione del quinto). The tool sets the two costs side by side on the same amount.',
    resume: (H) => `If you work in the Italian public sector there are two routes to a loan repaid by deduction from pay. The first is the INPS multi-year loan (prestito pluriennale), reserved for members of the Gestione unitaria credit fund and of the former IPOST credit fund, granted for a purpose listed in the INPS rules and documented, with an APR (TAEG) set by a table that depends on your age at the end. The second is salary assignment with a bank or finance company, open to non-members too and with no purpose to state, with the APR written in the quote and capped by the quarter’s usury threshold. The calculator takes the same amount and term and works out both instalments from the two APRs. For Marco, ${H.eur(V(H).importo)} over ten years, the INPS APR is ${H.pct(C(H, DIECI).ti / 100, 2)}; at this quarter’s average assignment rate of ${H.pct(TB(H) / 100, 2)}, the bank route costs ${H.eur(C(H, DIECI).diff)} more over the whole term.`,
    faqs: (H) => [
      { q: 'Which bank APR should I enter to compare with INPS?', a: 'The one on the quote you got from the bank or finance company, in the information form called SECCI. The calculator starts from the average rate recorded this quarter for assignments above fifteen thousand euros, which is only a benchmark: a real offer can be higher or lower, and the comparison only holds with your own figure.' },
      { q: 'Does the INPS versus bank comparison include fees and insurance?', a: 'Yes, because it uses two APRs rather than two nominal rates. The INPS APR includes the administration fee and the risk fund premium; for the assignment you enter the APR on the quote, which sums up interest and charges in one rate, including the insurance cover required by Presidential Decree 180/1950. A charge the quote leaves out of its APR is not seen by the calculator.' },
      { q: 'Can I hold an INPS multi-year loan and a bank assignment together?', a: `The assignment and the INPS loan both weigh on your pay, and the multi-year loan needs an instalment within one fifth of net pay. The rules on overall deduction limits are those for assignment and payment delegation: see the page on ${H.a('cessione-quinto-dipendenti-pubblici', 'salary assignment for public employees')}.` },
      { q: 'Why does the gap between INPS and bank change with my age?', a: 'The assignment APR in the calculator is the one you enter and does not depend on age. The INPS APR rises with your age at the last instalment, because the risk fund premium grows. The older you are, the smaller the gap between the two routes, for the same amount, term and bank offer.' },
    ],
    body: (H) => `
<h2>How the public employee loan cost is worked out</h2>
<p>The calculator reads the INPS APR from the official table (${H.src('inpsTaeg')}) for the term and your age at the end, then works out the INPS instalment and the bank instalment on the same amount, each from its own APR converted to a monthly rate. It multiplies each instalment by the number of months and shows the gap between the two totals. The starting bank APR is the average rate for assignments above fifteen thousand euros published in the quarter’s Treasury decree (${srcQ(H)}).</p>
${tab(H, false)}
<h2>Access conditions, not just cost</h2>
<p>The INPS multi-year loan is only for members of the Gestione unitaria or the former IPOST credit fund, runs five or ten years and requires one of the purposes in the INPS rules, with documents for the expense (${H.src('inpsPluriennale')}); the instalment cannot exceed one fifth. A bank assignment asks for no purpose; for State employees it runs five or ten years (${H.src('dpr180_6')}) and its APR cannot exceed the usury cap, shown on the page on ${H.a('tassi-di-usura', 'usury rate caps')}. The calculator shows what each route costs: the choice also turns on these requirements.</p>
<h2>Small sums</h2>
<p>If you need one to four months’ pay, INPS also has the ${H.a('piccolo-prestito-inps', 'small loan')}, over 12 to 48 instalments and not compared directly on this page.</p>`,
  },
});
