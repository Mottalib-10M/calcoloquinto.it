import { protesto } from '../engine';
import { P } from '../engine/params';
import { T, J, D, datum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando esce il protesto dal registro', 'When a protest leaves the register'),
  cta: '',
  exemple: (v) => T(l, `Esempio: protesto del ${datum(D(v.levata), l)}, pagato il ${datum(D(v.pagamento), l)}`, `Example: protest on ${datum(D(v.levata), l)}, paid on ${datum(D(v.pagamento), l)}`),
  inputs: [
    { id: 'levata', label: T(l, 'Data del protesto', 'Date of the protest'), def: J('2025-09-10'), date: true, dateExemple: { joursAvant: 443, partie: 'jours' } },
    { id: 'pagato', label: T(l, 'Hai pagato il debito?', 'Have you paid the debt?'), def: 1, decisif: true, options: [{ value: '1', label: T(l, 'Sì', 'Yes') }, { value: '0', label: 'No' }] },
    { id: 'pagamento', label: T(l, 'Data del pagamento', 'Date of payment'), def: J('2026-02-20'), date: true, dateExemple: { joursAvant: 280, partie: 'jours' }, showIf: (v) => v.pagato === 1 },
  ],
  run: (v) => {
    const p = protesto(D(v.levata), v.pagato === 1 ? D(v.pagamento) : undefined);
    const X = P.protesto;
    // Étapes : L. 77/1955 art. 4 c. 1, 3 (istanza au presidente della Camera di commercio, titre acquitté, 20 jours) ; L. 108/1996 art. 17 (riabilitazione).
    return {
      verdict: true,
      reponse: p.pagatoInTempo ? T(l, 'Puoi chiedere la cancellazione da subito', 'You can apply for removal now')
        : p.riabilitazioneDal ? T(l, `Riabilitazione dal ${datum(p.riabilitazioneDal, l)}`, `Rehabilitation from ${datum(p.riabilitazioneDal, l)}`)
        : T(l, `Nel registro fino al ${datum(p.finoRegistro, l)} circa`, `In the register until about ${datum(p.finoRegistro, l)}`),
      head: v.pagato === 1 ? [T(l, 'Uscita automatica dal registro, non prima del', 'Automatic exit from the register, not before'), datum(p.finoRegistro, l)]
        : [T(l, 'Pagamento utile per la cancellazione entro', 'Pay by this date for removal'), datum(p.limite, l)],
      rows: [],
      ensuite: p.pagatoInTempo
        ? { texte: T(l, `Presenta l’istanza al presidente della Camera di commercio della tua provincia, con la cambiale o il pagherò quietanzati e l’atto di protesto: decide entro ${X.decisione_giorni} giorni.`, `File the application with the president of your province’s Chamber of Commerce, with the receipted bill or note and the protest deed: it decides within ${X.decisione_giorni} days.`) }
        : p.riabilitazioneDal
        ? { texte: T(l, 'Da quella data chiedi la riabilitazione al presidente del tribunale o con atto notarile, con i documenti del pagamento; poi chiedi la cancellazione alla Camera di commercio.', 'From that date, apply for rehabilitation to the president of the court or by notarial deed, with proof of payment; then apply to the Chamber of Commerce for removal.') }
        : { texte: T(l, `Se paghi il debito, potrai chiedere la riabilitazione passato ${X.riabilitazione_anni} anno dal protesto, se non ne subisci altri.`, `If you pay the debt, you can apply for rehabilitation once ${X.riabilitazione_anni} year has passed since the protest, if you have no further protest.`) },
      note: p.riabilitazioneDal ? T(l, 'La riabilitazione spetta solo se nel frattempo non hai subito altri protesti.', 'Rehabilitation is available only if you have had no further protest in the meantime.') : undefined,
      go: [T(l, 'Vedi quanto restano le segnalazioni nelle centrali rischi →', 'See how long credit bureau records stay →'), T(l, '/it/prestiti-segnalati-crif/', '/en/credit-bureau-records/')],
      details: T(l, `Cambiale o vaglia cambiario (pagherò) pagati entro ${X.cancellazione_mesi} mesi dal protesto, con interessi e spese: chiedi la cancellazione alla Camera di commercio, che decide entro ${X.decisione_giorni} giorni e cancella entro ${X.esecuzione_giorni} giorni dalla decisione. Pagato dopo: puoi far annotare il pagamento e, passato ${X.riabilitazione_anni} anno dal protesto e senza altri protesti, chiedere la riabilitazione, concessa con decreto del presidente del tribunale o con atto notarile; con quel documento chiedi poi la cancellazione alla Camera di commercio (${X.decisione_giorni} giorni). Una modifica già approvata e rinviata più volte, oggi fissata al ${datum(X.giudice_pace_dal, l)}, sostituirà il presidente del tribunale con il giudice di pace. Senza cancellazione, il protesto resta ${X.registro_anni} anni dalla data in cui è stato registrato, di poco successiva al protesto: qui contiamo dalla data del protesto. La cancellazione per pagamento entro ${X.cancellazione_mesi} mesi non riguarda gli assegni.`, `Bill of exchange or promissory note paid within ${X.cancellazione_mesi} months of the protest, with interest and costs: apply to the Chamber of Commerce for removal; it decides within ${X.decisione_giorni} days and deletes within ${X.esecuzione_giorni} days of the decision. Paid later: you can have the payment noted and, once ${X.riabilitazione_anni} year has passed since the protest with no further protest, apply for rehabilitation, granted by decree of the president of the court or by notarial deed; with that document you then apply to the Chamber of Commerce for removal (${X.decisione_giorni} days). A change already enacted and postponed several times, now set for ${datum(X.giudice_pace_dal, l)}, will replace the president of the court with the justice of the peace. Without removal, the protest stays ${X.registro_anni} years from the date it was registered, shortly after the protest: here we count from the protest date. Removal after payment within ${X.cancellazione_mesi} months does not cover cheques.`),
      sources: T(l, 'Legge 77/1955, art. 4; legge 108/1996, art. 17; DL 381/1995, art. 3-bis.', 'Law 77/1955, art. 4; Law 108/1996, art. 17; Decree-Law 381/1995, art. 3-bis.'),
    };
  },
});
