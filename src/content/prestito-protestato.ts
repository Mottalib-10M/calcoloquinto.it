/** Prestito protestato : cancellazione e riabilitazione del protesto (legge 77/1955 art. 4 ; legge 108/1996 art. 17 ; DL 381/1995 art. 3-bis). */
import { defineGuide, type Helpers } from '../lib/guide-types';
const LEV = '2025-09-10';
const tab = (H: Helpers, it: boolean) => {
  const a = H.M.protesto(LEV, '2026-02-20'), b = H.M.protesto(LEV, '2027-01-15'), c = H.M.protesto(LEV);
  return H.table(
    [it ? 'Situazione' : 'Situation', it ? 'Strada' : 'Route', it ? 'Data utile' : 'Key date'],
    it ? [
      [`Pagato il ${H.date('2026-02-20')}`, 'Cancellazione alla Camera di commercio', `subito (pagamento entro il ${H.date(a.limite)})`],
      [`Pagato il ${H.date('2027-01-15')}`, 'Riabilitazione', `dal ${H.date(b.riabilitazioneDal!)}`],
      ['Non pagato', 'Nessuna: si attende', `uscita dal registro il ${H.date(c.finoRegistro)}`],
    ] : [
      [`Paid on ${H.date('2026-02-20')}`, 'Removal by the Chamber of Commerce', `now (paid by ${H.date(a.limite)})`],
      [`Paid on ${H.date('2027-01-15')}`, 'Rehabilitation', `from ${H.date(b.riabilitazioneDal!)}`],
      ['Not paid', 'None: you wait', `leaves the register on ${H.date(c.finoRegistro)}`],
    ],
    it ? `Cambiale protestata il ${H.date(LEV)}: tre casi` : `Bill of exchange protested on ${H.date(LEV)}: three cases`, ['l', 'l', 'l']);
};
export default defineGuide({
  id: 'prestito-protestato', group: 'debiti', order: 15, tool: 'mini', mini: 'protesto',
  related: ['prestiti-cattivi-pagatori', 'prestiti-segnalati-crif', 'cancellazione-crif'],
  sources: ['l77_4', 'l108_17', 'dl381_3bis'],
  it: {
    slug: 'prestito-protestato', nav: 'Protesto', card: 'Quando il protesto esce dal registro: cancellazione, riabilitazione, cinque anni.',
    title: 'Prestito protestato 2026: quando si cancella il protesto',
    description: 'Prestito protestato: inserisci la data del protesto e del pagamento e scopri se chiedere la cancellazione, la riabilitazione o quando il nome esce dal registro.',
    h1: 'Prestito protestato: prima togli il protesto dal registro',
    intro: 'Chi cerca un prestito da protestato parte da una domanda precisa: quando il protesto smette di comparire nel registro. Il calcolatore lo dice dalla data del protesto e da quella del pagamento.',
    resume: (H) => `Un protesto per una cambiale o un vaglia cambiario non pagati resta nel registro informatico dei protesti delle Camere di commercio per ${H.num(H.P.protesto.registro_anni)} anni, poi esce da solo. Ci sono due modi per toglierlo prima. Se paghi entro ${H.num(H.P.protesto.cancellazione_mesi)} mesi dal protesto, chiedi la cancellazione alla Camera di commercio, che decide entro ${H.num(H.P.protesto.decisione_giorni)} giorni dalla domanda. Se paghi più tardi, serve la riabilitazione: la chiedi al presidente del tribunale quando è passato almeno un anno dal protesto e dopo aver pagato; dal ${H.date(H.P.protesto.giudice_pace_dal)} la domanda va al giudice di pace. La riabilitazione porta con sé la cancellazione dal registro. Il calcolatore applica queste regole alle tue date e indica la prima data utile. Gli assegni seguono regole proprie, che qui non sono calcolate. Questo sito non offre prestiti: ti aiuta a capire quando la tua posizione torna pulita.`,
    faqs: (H) => [
      { q: 'Il protesto di un assegno si cancella come quello di una cambiale?', a: `No, non con le stesse regole. La cancellazione su domanda per pagamento entro ${H.num(H.P.protesto.cancellazione_mesi)} mesi riguarda le cambiali e i vaglia cambiari. Gli assegni bancari seguono una disciplina propria, che il calcolatore non tratta. Se il tuo protesto riguarda un assegno, chiedi alla Camera di commercio della tua provincia quale strada si applica al tuo caso.` },
      { q: 'Se non pago il debito, il protesto resta per sempre?', a: `No. Dopo ${H.num(H.P.protesto.registro_anni)} anni dalla data del protesto il nome esce dal registro informatico, anche se il debito non è stato pagato. L’uscita dal registro, però, non estingue il debito verso il creditore. Il calcolatore mostra la data di uscita d’ufficio nella riga sulla cancellazione automatica.` },
      { q: 'Dopo quanto tempo dal protesto posso chiedere la riabilitazione?', a: `Servono due condizioni: aver pagato e che sia passato almeno un anno dal protesto. Il calcolatore prende la più tarda delle due date. La domanda va al presidente del tribunale; dal ${H.date(H.P.protesto.giudice_pace_dal)} la competenza passa al giudice di pace. Una volta concessa, la riabilitazione comporta la cancellazione del protesto dal registro.` },
      { q: 'Quanto tempo ha la Camera di commercio per cancellare il protesto?', a: `Se hai pagato la cambiale o il vaglia entro ${H.num(H.P.protesto.cancellazione_mesi)} mesi dal protesto, la Camera di commercio decide sulla domanda di cancellazione entro ${H.num(H.P.protesto.decisione_giorni)} giorni. Conserva la prova del pagamento, con la data, perché è quella che conta per il termine. Conviene presentarla appena hai pagato: il calcolatore indica la data entro cui il pagamento è ancora utile.` },
    ],
    body: (H) => `
<h2>Prestito protestato: le date che contano per il registro</h2>
<p>Il calcolatore parte dalla data del protesto. Aggiunge ${H.num(H.P.protesto.cancellazione_mesi)} mesi per trovare il termine del pagamento utile alla cancellazione, e ${H.num(H.P.protesto.registro_anni)} anni per la cancellazione d’ufficio. Se hai pagato dopo il termine, la riabilitazione è possibile dalla più tarda tra la data del pagamento e un anno dopo il protesto. La tabella applica le regole a una cambiale protestata, con tre esiti diversi.</p>
${tab(H, true)}
<h2>Le norme sul protesto</h2>
<p>La cancellazione per pagamento entro dodici mesi è in ${H.src('l77_4')}. La riabilitazione del debitore protestato che ha pagato è in ${H.src('l108_17')}. La durata di cinque anni nel registro informatico è fissata da ${H.src('dl381_3bis')}.</p>
<h2>Protesto, centrali rischi e offerte di prestito</h2>
<p>Il registro dei protesti è distinto dalle centrali rischi private, che hanno tempi propri: li trovi in ${H.a('prestiti-segnalati-crif', 'prestiti segnalati CRIF')}. Se nel frattempo ricevi un’offerta di prestito, controlla che il TAEG non superi la soglia di usura con ${H.a('prestiti-cattivi-pagatori', 'la verifica di un’offerta')}: un protesto non autorizza tassi oltre il limite di legge.</p>`,
  },
  en: {
    slug: 'protested-bill-removal', nav: 'Protested bills', card: 'When a protest leaves the register: removal, rehabilitation, five years.',
    title: 'Protested bill removal 2026: when the record is cleared',
    description: 'Protested bill removal: enter the protest and payment dates and find out whether to apply for removal or rehabilitation, or when your name leaves the register.',
    h1: 'Protested bill removal: clearing the protest from the register',
    intro: 'If an unpaid bill was protested (protesto), the first question is when the protest stops showing in the register. The calculator gives the protested bill removal date from the protest and payment dates.',
    resume: (H) => `A protest for an unpaid bill of exchange or promissory note (cambiale, vaglia cambiario) stays in the Italian Chambers of Commerce’s electronic register of protests for ${H.num(H.P.protesto.registro_anni)} years, then drops off by itself. There are two ways to remove it sooner. If you pay within ${H.num(H.P.protesto.cancellazione_mesi)} months of the protest, apply to the Chamber of Commerce for removal; it decides within ${H.num(H.P.protesto.decisione_giorni)} days of the application. If you pay later, you need rehabilitation (riabilitazione): you apply to the president of the court once at least a year has passed since the protest and after paying; from ${H.date(H.P.protesto.giudice_pace_dal)} the application goes to the justice of the peace (giudice di pace). Rehabilitation brings removal from the register with it. The calculator applies these rules to your dates and shows the earliest useful date. Cheques follow rules of their own, which are not calculated here. This site offers no loans: it helps you see when your record is clean again.`,
    faqs: (H) => [
      { q: 'Is a protested cheque removed the same way as a bill of exchange?', a: `No, not under the same rules. Removal on application after payment within ${H.num(H.P.protesto.cancellazione_mesi)} months applies to bills of exchange and promissory notes. Cheques have a regime of their own, which the calculator does not cover. If your protest concerns a cheque, ask the Chamber of Commerce in your province which route applies to your case.` },
      { q: 'If I never pay, does the protest stay for ever?', a: `No. ${H.num(H.P.protesto.registro_anni)} years after the protest date your name leaves the electronic register, even if the debt was never paid. Leaving the register does not, however, extinguish the debt owed to the creditor. The calculator shows the date of automatic removal in the line on removal from the register.` },
      { q: 'How long after the protest can I apply for rehabilitation?', a: `Two conditions apply: you must have paid, and at least a year must have passed since the protest. The calculator takes the later of the two dates. The application goes to the president of the court; from ${H.date(H.P.protesto.giudice_pace_dal)} the justice of the peace takes over. Once granted, rehabilitation removes the protest from the register.` },
      { q: 'How long does the Chamber of Commerce take to remove the protest?', a: `If you paid the bill within ${H.num(H.P.protesto.cancellazione_mesi)} months of the protest, the Chamber of Commerce decides on the removal application within ${H.num(H.P.protesto.decisione_giorni)} days. Keep proof of payment showing the date, as that date is what counts for the deadline. It is best to apply as soon as you have paid: the calculator shows the date by which payment still counts.` },
    ],
    body: (H) => `
<h2>Protested bill removal: the dates that matter</h2>
<p>The calculator starts from the protest date. It adds ${H.num(H.P.protesto.cancellazione_mesi)} months to find the deadline for a payment that allows removal, and ${H.num(H.P.protesto.registro_anni)} years for automatic removal. If you paid after the deadline, rehabilitation is possible from the later of the payment date and one year after the protest. The table applies the rules to one protested bill with three different outcomes.</p>
${tab(H, false)}
<h2>The law on protests</h2>
<p>Removal after payment within twelve months is in ${H.src('l77_4')}. Rehabilitation of a protested debtor who has paid is in ${H.src('l108_17')}. The five years in the electronic register are set by ${H.src('dl381_3bis')}.</p>
<h2>Protests, credit bureaus and loan offers</h2>
<p>The register of protests is separate from the private credit bureaus, which keep their own timetable: see ${H.a('prestiti-segnalati-crif', 'credit bureau records')}. If you receive a loan offer in the meantime, check that its APR stays under the usury cap with ${H.a('prestiti-cattivi-pagatori', 'the usury check for a loan offer')}: a protest does not allow rates above the legal limit.</p>`,
  },
});
