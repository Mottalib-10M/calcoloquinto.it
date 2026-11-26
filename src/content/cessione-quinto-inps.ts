/** Cessione del quinto della pensione : i controlli dell'INPS sul contratto (scheda INPS ; DPR 180/1950 art. 1 ; L. 108/1996 art. 2). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const PE = (H: Helpers) => H.P.exemple.valeurs.pensione;
const R = (H: Helpers) => H.M.cedibilePensione(PE(H));
const MESI = (H: Helpers) => H.P.quinto.durata_max_mesi;
const Q = (H: Helpers) => H.M.trimestreCorrente(H.today);
const prova = (H: Helpers, f: number) => {
  const ric = H.P.exemple.valeurs.importo * f, taeg = H.M.taegDaFlussi(ric, R(H), MESI(H)), s = H.M.soglia(H.M.categoriaCessione(ric), Q(H)).soglia;
  return { ric, taeg, s, ok: taeg <= s };
};
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Somma ricevuta' : 'Amount received', it ? 'TAEG calcolato' : 'Computed APR', it ? 'Soglia del trimestre' : 'Cap this quarter', it ? 'Controllo del tasso' : 'Rate check'],
  [1, 0.85, 0.7].map((f) => { const p = prova(H, f); return [H.eur(p.ric), H.pct(p.taeg / 100, 2), H.pct(p.s / 100, 2), p.ok ? (it ? 'superato' : 'passed') : (it ? 'non superato' : 'failed')]; }),
  it ? `Pensione netta di ${H.eur(PE(H))}, rata di ${H.eur(R(H), 2)} per ${MESI(H)} mesi` : `Net pension of ${H.eur(PE(H))}, instalment of ${H.eur(R(H), 2)} for ${MESI(H)} months`, ['l', 'r', 'r', 'l']);
export default defineGuide({
  id: 'cessione-quinto-inps', group: 'quinto', order: 4, tool: 'mini', mini: 'controlliInps',
  related: ['cessione-quinto-pensionati', 'tassi-di-usura', 'simulazione-cessione-quinto', 'rinnovo-cessione-quinto'],
  sources: ['inpsCessione', 'dpr180_1', 'l108_2', 'cc1815', 'mef2026q4'],
  it: {
    slug: 'cessione-quinto-inps', nav: 'Controlli INPS', card: 'Le verifiche che l’INPS fa sul contratto prima di trattenere la rata.',
    title: 'Cessione del quinto INPS 2026: i controlli sul contratto',
    description: 'Cessione del quinto INPS sulla pensione: verifica il tuo contratto come fa l’INPS, con rata entro il quinto, durata entro dieci anni e TAEG sotto la soglia.',
    h1: 'Cessione del quinto INPS: i controlli prima della trattenuta',
    intro: 'Nella cessione del quinto INPS la banca firma con te, ma la rata la trattiene l’INPS. Prima di farlo, l’istituto controlla il contratto. Qui rifai gli stessi controlli partendo da ciò che ricevi e da ciò che restituisci.',
    resume: (H) => `Quando cedi un quinto della pensione, il contratto passa all’INPS, che deve trattenere la rata ogni mese. L’INPS non si limita a eseguire: verifica che il tasso non superi la soglia di usura, che la rata stia entro il quinto cedibile, che la durata non vada oltre dieci anni e che tutti i costi siano indicati nel contratto. Se il contratto non è conforme, l’INPS non dà corso alla trattenuta. Il calcolatore rifà i primi tre controlli. Il TAEG non lo prende dal preventivo: lo ricava dalla somma che arriva sul tuo conto e dalle rate che paghi, quindi comprende spese, commissioni e polizze. Con la pensione di Marco, ${H.eur(PE(H))} netti, la rata massima è ${H.eur(R(H), 2)}. Se per dieci anni di quella rata ricevesse ${H.eur(prova(H, 1).ric)}, il TAEG sarebbe ${H.pct(prova(H, 1).taeg / 100, 2)}, contro una soglia di ${H.pct(prova(H, 1).s / 100, 2)}. Il quarto controllo, i costi scritti nel contratto, lo fai tu sul SECCI.`,
    faqs: (H) => [
      { q: 'Che cosa succede se l’INPS rifiuta la trattenuta?', a: 'La trattenuta non parte dalla pensione finché il contratto non è conforme: lo indica l’INPS nella sua scheda sulla cessione. Il calcolatore ti mostra quale controllo non è superato, così sai su che cosa chiedere spiegazioni alla banca: rata oltre il quinto cedibile, durata oltre dieci anni o TAEG oltre la soglia. I costi scritti nel contratto li verifichi sul SECCI.' },
      { q: 'Perché il TAEG del calcolatore è diverso da quello del preventivo?', a: 'Perché parte dalla somma che ricevi davvero, non dal capitale dichiarato. Se dal capitale vengono tolte commissioni, spese o premi che paghi tu, ricevi meno e il tasso effettivo sale. Se la differenza è ampia, chiedi alla banca quali voci mancano nel TAEG scritto: tutte quelle legate al credito devono esserci.' },
      { q: 'Quale soglia di usura usa l’INPS per una cessione?', a: `Quella della categoria cessione del quinto nel trimestre della firma, divisa per importo: fino a quindicimila euro e oltre. Nel trimestre in corso la soglia è ${H.pct(H.M.soglia('cessione_15', Q(H)).soglia / 100, 2)} sotto quindicimila euro e ${H.pct(H.M.soglia('cessione_oltre', Q(H)).soglia / 100, 2)} sopra. Il calcolatore sceglie la categoria in base alla somma che ricevi.` },
      { q: 'Se il contratto supera la soglia ma è già in corso, cosa posso fare?', a: 'Un contratto oltre la soglia è usurario: la clausola sugli interessi è nulla e non sono dovuti interessi, resta da restituire il capitale. Puoi chiedere alla banca di rifare i conti e la restituzione di quanto pagato in più. Se rifiuta, puoi rivolgerti all’Arbitro bancario finanziario. Conserva contratto, SECCI e cedolini della pensione.' },
    ],
    body: (H) => `
<h2>Cessione del quinto INPS: i quattro controlli</h2>
<p>La scheda dell’istituto ${H.src('inpsCessione')} elenca le verifiche. La rata deve stare nel quinto cedibile previsto da ${H.src('dpr180_1')}, al netto delle ritenute fiscali e senza intaccare il trattamento minimo. La durata non può superare dieci anni. Il tasso deve restare sotto la soglia di ${H.src('l108_2')}. Tutti i costi devono comparire nel contratto. Prima ancora, l’INPS controlla che la prestazione sia cedibile: assegno sociale, invalidità civile e pensioni integrate al minimo sono escluse.</p>
<h2>Lo stesso prestito con somme ricevute diverse</h2>
<p>La rata di Marco resta la stessa, ma cambia la somma che gli arriva sul conto. Meno ricevi a parità di rata, più alto è il tasso effettivo. La soglia è quella del ${H.src(H.P.usura.trimestri[Q(H)].src as Parameters<Helpers['src']>[0], 'decreto del trimestre')}, per la categoria che corrisponde all’importo.</p>
${tab(H, true)}
<h2>Se un controllo non è superato</h2>
<p>Per un tasso oltre la soglia vale ${H.src('cc1815')}: nessun interesse è dovuto. Per una rata oltre il quinto, la pensione che ti resta va ricalcolata con ${H.a('cessione-quinto-pensionati', 'il calcolo della cessione della pensione')}. Le soglie di tutte le categorie sono nella pagina ${H.a('tassi-di-usura', 'sui tassi di usura')}.</p>`,
  },
  en: {
    slug: 'inps-assignment-checks', nav: 'INPS checks', card: 'The checks INPS runs on the contract before it deducts the instalment.',
    title: 'INPS assignment checks 2026: will your contract pass?',
    description: 'INPS checks on a pension assignment in Italy: test your contract as INPS does, with instalment within one fifth, term within ten years and APR below the cap.',
    h1: 'INPS assignment checks before the deduction starts',
    intro: 'With a pension assignment (cessione del quinto della pensione) the lender signs with you, but INPS deducts the instalment. Before it does, INPS runs its assignment checks on the contract. Here you repeat them, starting from what you receive and what you repay.',
    resume: (H) => `When you assign one fifth of your pension, the contract goes to INPS, which has to deduct the instalment every month. INPS does not simply carry it out: it checks that the rate does not exceed the usury cap, that the instalment stays within the assignable fifth, that the term is no longer than ten years and that every cost is stated in the contract. If the contract does not comply, INPS does not start the deduction. The calculator repeats the first three checks. It does not take the APR from the quote: it works it out from the amount that reaches your account and the instalments you pay, so charges, fees and insurance are all in. On Marco’s pension, ${H.eur(PE(H))} net, the maximum instalment is ${H.eur(R(H), 2)}. If ten years of that instalment brought him ${H.eur(prova(H, 1).ric)}, the APR would be ${H.pct(prova(H, 1).taeg / 100, 2)}, against a cap of ${H.pct(prova(H, 1).s / 100, 2)}. The fourth check, costs written in the contract, is yours to do on the SECCI form.`,
    faqs: (H) => [
      { q: 'What happens if INPS refuses to make the deduction?', a: 'The deduction does not start from the pension until the contract complies: INPS says so on its assignment page. The calculator shows which check fails, so you know what to ask the lender about: an instalment above the assignable fifth, a term over ten years or an APR above the cap. The costs written in the contract you check on the SECCI form.' },
      { q: 'Why is the calculator’s APR different from the one on the quote?', a: 'Because it starts from the amount you actually receive, not the stated capital. If fees, charges or premiums you pay are taken out of the capital, you receive less and the effective rate goes up. If the gap is wide, ask the lender which items are missing from the written APR (TAEG): every cost linked to the credit must be there.' },
      { q: 'Which usury cap does INPS apply to an assignment?', a: `The cap for the salary and pension assignment category in the quarter of signing, split by amount: up to fifteen thousand euros and above. This quarter the cap is ${H.pct(H.M.soglia('cessione_15', Q(H)).soglia / 100, 2)} below fifteen thousand euros and ${H.pct(H.M.soglia('cessione_oltre', Q(H)).soglia / 100, 2)} above. The calculator picks the category from the amount you receive.` },
      { q: 'If a running contract is above the cap, what can I do?', a: 'A contract above the cap is usurious: the interest clause is void and no interest is owed, only the capital is repaid. You can ask the lender to redo the sums and refund what you overpaid. If it refuses, you can go to the Banking and Financial Ombudsman (ABF). Keep the contract, the SECCI form and your pension slips.' },
    ],
    body: (H) => `
<h2>INPS assignment checks: the four tests</h2>
<p>The INPS page ${H.src('inpsCessione')} lists the checks. The instalment must stay within the assignable fifth set by ${H.src('dpr180_1')}, net of tax and without cutting into the minimum pension. The term cannot exceed ten years. The rate must stay below the cap under ${H.src('l108_2')}. Every cost must appear in the contract. Even before that, INPS checks that the benefit can be assigned: the social allowance, civil disability benefits and pensions topped up to the minimum are excluded.</p>
<h2>The same loan with different amounts received</h2>
<p>Marco’s instalment stays the same, but the amount paid into his account changes. The less you receive for the same instalment, the higher the effective rate. The cap is the one in the ${H.src(H.P.usura.trimestri[Q(H)].src as Parameters<Helpers['src']>[0], 'decree for the quarter')}, for the category matching the amount.</p>
${tab(H, false)}
<h2>If a check fails</h2>
<p>For a rate above the cap, ${H.src('cc1815')} applies: no interest is owed. For an instalment above the fifth, recalculate the pension you keep with ${H.a('cessione-quinto-pensionati', 'the pension assignment calculator')}. The caps for every category are on the page ${H.a('tassi-di-usura', 'about usury rates')}.</p>`,
  },
});
