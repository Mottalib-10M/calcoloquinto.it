/** Delega di pagamento accanto alla cessione del quinto (DPR 180/1950 artt. 66, 70 ; c.c. art. 1269). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const X = (H: Helpers) => H.P.exemple.valeurs;
const D = (H: Helpers, p = 0) => H.M.delegaMassima(X(H).netto, X(H).rata_cessione, p);
const META = (H: Helpers) => X(H).netto * H.P.quinto.tetto_complessivo;
const tab = (H: Helpers, it: boolean) => H.table(
  [it ? 'Pignoramenti in corso' : 'Garnishments running', it ? 'Rata massima della delega' : 'Maximum delegation instalment', it ? 'Netto che resta' : 'Net pay left'],
  [0, 0.1, 0.15, 0.2].map((f) => { const p = X(H).netto * f, d = D(H, p); return [H.eur(p), H.eur(d, 2), H.eur(X(H).netto - X(H).rata_cessione - p - d, 2)]; }),
  it ? `Stipendio netto di ${H.eur(X(H).netto)}, cessione di ${H.eur(X(H).rata_cessione)}, tetto della metà ${H.eur(META(H))}` : `Net pay of ${H.eur(X(H).netto)}, assignment of ${H.eur(X(H).rata_cessione)}, one-half cap ${H.eur(META(H))}`, ['l', 'r', 'r']);
export default defineGuide({
  id: 'delega-di-pagamento', group: 'quinto', order: 7, tool: 'mini', mini: 'delega',
  related: ['cessione-quinto-stipendio', 'cessione-quinto-dipendenti-pubblici', 'rinnovo-cessione-quinto', 'simulazione-cessione-quinto'],
  sources: ['dpr180_66', 'dpr180_70', 'cc1269'],
  it: {
    slug: 'delega-di-pagamento', nav: 'Delega di pagamento', card: 'Quanto può valere una delega accanto alla cessione e quanto resta in busta paga.',
    title: 'Delega di pagamento 2026: la seconda rata sulla busta paga',
    description: 'Delega di pagamento accanto alla cessione del quinto: calcola la rata massima della delega, il tetto della metà dello stipendio e quanto ti resta in busta paga.',
    h1: 'Delega di pagamento: la seconda trattenuta accanto alla cessione',
    intro: 'La delega di pagamento è un secondo prestito rimborsato con una trattenuta in busta paga, accanto alla cessione del quinto. Ha un suo tetto e uno comune con la cessione: qui calcoli entrambi e quanto ti resta.',
    resume: (H) => `Chi ha già una cessione del quinto può chiedere un secondo prestito con delega di pagamento, detto anche doppio quinto. La delega funziona così: tu incarichi il datore di lavoro di versare ogni mese una parte dello stipendio a chi ti ha prestato. L’articolo 66 del DPR 180 del 1950 limita la trattenuta della delega a un quinto dello stipendio, e l’articolo 70 aggiunge un tetto comune: cessione, delega ed eventuali pignoramenti insieme non superano la metà del netto, salvo il consenso dell’amministrazione. Con lo stipendio di Marco, ${H.eur(X(H).netto)}, e la sua cessione di ${H.eur(X(H).rata_cessione)}, la delega può arrivare a ${H.eur(D(H), 2)} al mese e in busta paga resterebbero ${H.eur(X(H).netto - X(H).rata_cessione - D(H), 2)}. A differenza della cessione, il datore di lavoro non è obbligato ad accettare la delega: serve il suo consenso, o una convenzione con la finanziaria. E se cambi lavoro, il datore nuovo non è vincolato.`,
    faqs: (H) => [
      { q: 'Il datore di lavoro può rifiutare una delega di pagamento?', a: 'Sì. Il datore di lavoro non è obbligato ad accettare una delega: serve il suo consenso, dato caso per caso o attraverso una convenzione con la finanziaria. Senza quel consenso la trattenuta non parte e la rata non arriva al creditore. Per questo, prima di firmare, chiedi all’ufficio del personale se accetta deleghe e a quali condizioni.' },
      { q: 'Cessione e delega insieme possono superare metà dello stipendio?', a: `Solo con il consenso dell’amministrazione da cui dipendi. Senza quel consenso cessione, delega e pignoramenti si fermano alla metà del netto: per Marco ${H.eur(META(H))}. Con la sua cessione di ${H.eur(X(H).rata_cessione)} la delega trova spazio per un quinto pieno, quindi il tetto della metà non lo frena; lo frenerebbe una cessione più alta o un pignoramento.` },
      { q: 'Un pignoramento sullo stipendio riduce la delega?', a: `Sì, perché il tetto della metà conta tutte le trattenute: cessione, delega e pignoramenti. Con un pignoramento di ${H.eur(X(H).netto * 0.15)} al mese, la delega di Marco scenderebbe a ${H.eur(D(H, X(H).netto * 0.15), 2)}. Con il consenso dell’amministrazione la metà può essere superata, ma il calcolatore mostra il tetto ordinario.` },
      { q: 'Che cosa succede alla delega se cambio lavoro?', a: 'La delega lega il datore di lavoro che l’ha accettata, non quello nuovo. Se cambi impiego, il nuovo datore non è tenuto a continuare la trattenuta e il debito resta da pagare in altro modo, secondo il contratto. Prima di cambiare impiego, conviene sapere quante rate mancano e che cosa prevede il contratto in quel caso.' },
    ],
    body: (H) => `
<h2>Delega di pagamento: le regole del doppio quinto</h2>
<p>La figura generale è quella di ${H.src('cc1269')}: il debitore delega un terzo, qui il datore di lavoro, a pagare il creditore. Per gli stipendi la regola speciale è ${H.src('dpr180_66')}, con una trattenuta che non supera un quinto. Il limite comune è in ${H.src('dpr180_70')}: cessione, delega e pignoramenti insieme non vanno oltre la metà dello stipendio, salvo consenso dell’amministrazione.</p>
<h2>Quanto resta a Marco con cessione e delega</h2>
<p>Finché le trattenute stanno sotto la metà, la delega vale un quinto pieno. Un pignoramento sposta il conto: ogni euro pignorato oltre lo spazio libero toglie un euro alla delega.</p>
${tab(H, true)}
<h2>Delega e cessione non sono la stessa cosa</h2>
<p>La delega dipende dal consenso del datore di lavoro e non vincola un datore nuovo: sono i due punti che il calcolatore ricorda sotto il risultato. Se ti interessa capire come la cessione convive con un pignoramento, guarda ${H.a('cessione-quinto-stipendio', 'cessione e pignoramento sullo stipendio')}. Se invece vuoi più liquidità sulla cessione che hai, valuta ${H.a('rinnovo-cessione-quinto', 'il rinnovo')}, che estingue il contratto in corso.</p>`,
  },
  en: {
    slug: 'payment-delegation', nav: 'Payment delegation', card: 'What a delegation can add next to the assignment and what is left in your pay.',
    title: 'Payment delegation 2026: a second deduction from your pay',
    description: 'Payment delegation next to a salary assignment in Italy: work out the maximum delegation instalment, the one-half cap on all deductions and what is left.',
    h1: 'Payment delegation: the second deduction next to the assignment',
    intro: 'A payment delegation (delega di pagamento) is a second loan repaid through a deduction from your pay, next to the salary assignment. It has its own cap and a cap shared with the assignment: here you work out both and what you keep.',
    resume: (H) => `If you already have a salary assignment, you can ask for a second loan repaid by payment delegation, often called a double fifth (doppio quinto). A delegation works like this: you instruct your employer to pay part of your salary to the lender every month. Article 66 of Presidential Decree 180 of 1950 caps the delegation deduction at one fifth of pay, and article 70 adds a shared cap: assignment, delegation and any garnishments together cannot exceed half of net pay, unless the employer consents. On Marco’s pay, ${H.eur(X(H).netto)}, with his assignment of ${H.eur(X(H).rata_cessione)}, the delegation can reach ${H.eur(D(H), 2)} a month and his payslip would show ${H.eur(X(H).netto - X(H).rata_cessione - D(H), 2)}. Unlike an assignment, the employer does not have to accept a delegation: it needs its consent, or an agreement with the lender. And if you change jobs, the new employer is not bound by it.`,
    faqs: (H) => [
      { q: 'Can my employer refuse a payment delegation?', a: 'Yes. Your employer does not have to accept a delegation: it needs its consent, given case by case or through an agreement with the lender. Without that consent the deduction does not start and the instalment never reaches the creditor. So before signing, ask your HR office whether it accepts delegations and on what terms.' },
      { q: 'Can assignment and delegation together take more than half my pay?', a: `Only with the consent of the employer you work for. Without it, assignment, delegation and garnishments stop at half of net pay: for Marco ${H.eur(META(H))}. With his assignment of ${H.eur(X(H).rata_cessione)} the delegation has room for a full fifth, so the one-half cap does not hold it back; a larger assignment or a garnishment would.` },
      { q: 'Does a garnishment on my pay reduce the delegation?', a: `Yes, because the one-half cap counts every deduction: assignment, delegation and garnishments. With a garnishment of ${H.eur(X(H).netto * 0.15)} a month, Marco’s delegation would fall to ${H.eur(D(H, X(H).netto * 0.15), 2)}. With the employer’s consent half can be exceeded, but the calculator shows the ordinary cap.` },
      { q: 'What happens to the delegation if I change jobs?', a: 'A delegation binds the employer that accepted it, not a new one. If you change jobs, the new employer does not have to keep making the deduction and the debt still has to be paid some other way, under the contract. Before changing jobs, it is worth knowing how many instalments are left and what the contract says for that case.' },
    ],
    body: (H) => `
<h2>Payment delegation: the double-fifth rules</h2>
<p>The general concept is in ${H.src('cc1269')}: the debtor instructs a third party, here the employer, to pay the creditor. For salaries the special rule is ${H.src('dpr180_66')}, with a deduction of no more than one fifth. The shared limit is in ${H.src('dpr180_70')}: assignment, delegation and garnishments together cannot exceed half of pay, unless the employer consents.</p>
<h2>What Marco keeps with assignment and delegation</h2>
<p>As long as the deductions stay below half, the delegation is worth a full fifth. A garnishment changes the sum: each euro garnished beyond the free room takes a euro off the delegation.</p>
${tab(H, false)}
<h2>A delegation is not an assignment</h2>
<p>A delegation depends on the employer’s consent and does not bind a new employer: the calculator repeats both points under the result. To see how an assignment lives alongside a garnishment, look at ${H.a('cessione-quinto-stipendio', 'salary assignment and garnishment')}. If you want more cash from the assignment you already have, consider ${H.a('rinnovo-cessione-quinto', 'renewing it')}, which pays off the running contract.</p>`,
  },
});
