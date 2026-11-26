/** Calculs du site (cessione del quinto, prestiti INPS, usura, debiti, mutuo). Toutes les valeurs viennent de `P`. */
import { P } from './params';
import { addMonths, addDays, type ISO } from './dates';

const r2 = (x: number) => Math.round(x * 100) / 100;

// ── Mathématiques du prêt (amortissement à la française) ──
/** Taux mensuel équivalent à un TAEG annuel effectif (TAEG en %). */
export const mensileDaTaeg = (taeg: number) => Math.pow(1 + taeg / 100, 1 / 12) - 1;
/** Taux mensuel d'un TAN nominal annuel (en %). */
export const mensileDaTan = (tan: number) => tan / 1200;
export const rata = (capitale: number, i: number, n: number) => (n <= 0 ? 0 : i === 0 ? capitale / n : (capitale * i) / (1 - Math.pow(1 + i, -n)));
export const capitaleDaRata = (r: number, i: number, n: number) => (n <= 0 ? 0 : i === 0 ? r * n : (r * (1 - Math.pow(1 + i, -n))) / i);
/** Debito residuo après k rate payées. */
export const residuo = (capitale: number, i: number, n: number, k: number) => Math.max(0, capitaleDaRata(rata(capitale, i, n), i, n - Math.min(k, n)));
/** TAEG (%) d'un prêt : somme réellement reçue, rata constante, n mois (taux de rendement interne, par dichotomie). */
export function taegDaFlussi(ricevuto: number, r: number, n: number): number {
  if (ricevuto <= 0 || r <= 0 || n <= 0 || r * n <= ricevuto) return 0;
  let lo = 0, hi = 1;
  for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (capitaleDaRata(r, m, n) > ricevuto) lo = m; else hi = m; }
  return (Math.pow(1 + (lo + hi) / 2, 12) - 1) * 100;
}

// ── Usura (L. 108/1996 art. 2 c. 4) ──
export type Categoria = keyof typeof P.usura.categorie;
export const sogliaDaTegm = (tegm: number) => Math.min(tegm * P.usura.moltiplicatore + P.usura.punti, tegm + P.usura.scarto_max);
/** Indice du trimestre publié qui couvre la date ; -1 si aucun (avant 2026 ou 2027 non publié). */
export const trimestreDi = (d: ISO) => P.usura.trimestri.findIndex((t) => d >= t.dal && d <= t.al);
/** Dernier trimestre publié à la date (sinon le plus récent). */
export const trimestreCorrente = (d: ISO) => { const k = trimestreDi(d); return k >= 0 ? k : P.usura.trimestri.length - 1; };
export function soglia(cat: Categoria, q: number) { const tegm = P.usura.categorie[cat].tegm[q]; return { tegm, soglia: sogliaDaTegm(tegm), trimestre: P.usura.trimestri[q] }; }
/** Catégorie « cessione » selon le montant (seuil 15 000 € dans les décrets MEF). */
export const categoriaCessione = (importo: number): Categoria => (importo <= P.usura.limite_cessione ? 'cessione_15' : 'cessione_oltre');

// ── Cessione del quinto (DPR 180/1950) ──
export const quinto = (netto: number) => netto * P.quinto.frazione;
/** Art. 68 : pignoramento déjà en cours → cessione ≤ 2/5 − quota pignorata, et ≤ 1/5. */
export const cedibileConPignoramento = (netto: number, pign: number) => Math.max(0, Math.min(quinto(netto), netto * P.quinto.pign_prima_tetto - pign));
/** Art. 68 : pignoramento successivo → ≤ 1/2 − quota ceduta, et ≤ 1/5 (c.p.c. 545). */
export const pignorabileDopoCessione = (netto: number, ceduta: number) => Math.max(0, Math.min(netto * P.pignoramento.quota_stipendio, netto * P.quinto.pign_dopo_tetto - ceduta));
/** Art. 66 : delega ≤ 1/5 ; art. 70 : cessione + delega ≤ 1/2 sans accord de l'administration. Les pignoramenti, que l'art. 70 ne nomme pas, sont comptés dans la moitié par prudence (dit à l'écran). */
export const delegaMassima = (netto: number, cessione: number, pign = 0) => Math.max(0, Math.min(quinto(netto), netto * P.quinto.tetto_complessivo - cessione - pign));
/** Art. 1 : pension → 1/5 du net, sans descendre sous le trattamento minimo (si connu). */
export const cedibilePensione = (netto: number, minimo = 0) => Math.max(0, Math.min(quinto(netto), minimo > 0 ? netto - minimo : Infinity));
/** Art. 39 : première date de rinnovo (2 ans pour 60 mois, 4 ans pour 120 ; 1 an après une extinction anticipée). */
export const dataRinnovo = (inizio: ISO, durata: number, estinzione = false) => addMonths(inizio, 12 * (estinzione ? P.quinto.rinnovo_dopo_estinzione_anni : (P.quinto.rinnovo_anni as Record<string, number>)[String(durata)] ?? 4));
/** Rata max, capital et coût pour un netto, une durée et un TAEG. */
export function simulaQuinto(netto: number, mesi: number, taeg: number) {
  const r = quinto(netto), cap = capitaleDaRata(r, mensileDaTaeg(taeg), mesi);
  return { rata: r, capitale: cap, totale: r * mesi, costo: r * mesi - cap };
}

// ── Remboursement anticipé (TUB art. 125-sexies) ──
/** Indennizzo massimo (c. 4) ; nul si tout le debito residuo est remboursé et ≤ 10 000 € (c. 5 d) ; jamais plus que les intérêts restants. */
export function indennizzo(residuoDebito: number, mesiRestanti: number, interessiRestanti = Infinity) {
  if (residuoDebito <= P.rimborso.esente_fino) return 0;
  return Math.min(residuoDebito * (mesiRestanti > P.rimborso.soglia_mesi ? P.rimborso.indennizzo_oltre_anno : P.rimborso.indennizzo_entro_anno), Math.max(0, interessiRestanti));
}

// ── Pignoramento (c.p.c. art. 545) ──
export const assegnoMensile = (y = 2026) => (P.assegno_sociale.mensile as Record<string, number>)[String(y)] ?? P.assegno_sociale.mensile['2026'];
export const assegnoAnnuo = (y = 2026) => (P.assegno_sociale.annuo as Record<string, number>)[String(y)] ?? P.assegno_sociale.annuo['2026'];
export const pensioneImpignorabile = () => Math.max(P.pignoramento.pensione_minimo_assoluto, P.pignoramento.pensione_multiplo_assegno * assegnoMensile());
export const pensionePignorabile = (netto: number) => Math.max(0, netto - pensioneImpignorabile()) * P.pignoramento.quota_stipendio;

// ── Prestiti INPS (Gestione unitaria) ──
export type DurataInps = 12 | 24 | 36 | 48 | 60 | 120;
/** TAEG INPS selon la durée et l'âge à l'échéance ; null si l'âge dépasse la table (90 ans) ou est sous le minimum. */
export function taegInps(durata: DurataInps, etaScadenza: number): number | null {
  const t = P.inps.taeg as unknown as Record<string, number[]> & { fasce: number[] };
  const min = (P.inps.eta_min as Record<string, number>)[String(durata)];
  if (etaScadenza < min) return null;
  const k = t.fasce.findIndex((f) => etaScadenza <= f);
  return k < 0 ? null : t[String(durata)][k];
}
export function piccoloPrestito(netto: number, mensilita: number, durata: 12 | 24 | 36 | 48) {
  const importo = netto * mensilita, spese = importo * P.inps.spese_amministrazione;
  const r = rata(importo, mensileDaTan(P.inps.tan_piccolo), durata);
  return { importo, spese, rata: r, totale: r * durata, quinto: quinto(netto) };
}
export function pluriennale(importo: number, durata: 60 | 120) {
  const r = rata(importo, mensileDaTan(P.inps.tan_pluriennale), durata);
  return { importo, spese: importo * P.inps.spese_amministrazione, rata: r, totale: r * durata };
}
/** Rinnovo INPS : piccolo prestito après 5 rate par année de durée ; pluriennale après 2 / 4 ans (comme l'art. 39). */
export const rinnovoInps = (primaRata: ISO, durata: DurataInps) => durata <= 48
  ? addMonths(primaRata, P.inps.rinnovo_rate_per_anno * (durata / 12) - 1)
  : addMonths(primaRata, 12 * (P.inps.rinnovo_pluriennale_anni as Record<string, number>)[String(durata)]);

// ── Esdebitazione dell'incapiente (CCII art. 283 ; DPCM 159/2013) ──
export const scalaIsee = (n: number) => { const s = P.esdebitazione.scala; return n <= s.length ? s[Math.max(1, n) - 1] : s[s.length - 1] + (n - s.length) * P.esdebitazione.scala_extra; };
export const sogliaIncapiente = (componenti: number) => r2(assegnoAnnuo() * P.esdebitazione.moltiplicatore * scalaIsee(componenti));

// ── CRIF / SIC (Codice di condotta, all. 2) ──
export type TipoSegnalazione = 1 | 2 | 3;
/** 1 = ritardo ≤ 2 rate regolarizzato, 2 = > 2 rate regolarizzato (dès la regolarizzazione), 3 = insoluto (dès la scadenza contractuelle). */
export function fineSegnalazione(tipo: TipoSegnalazione, data: ISO) {
  const c = P.crif;
  if (tipo === 1) return { fine: addMonths(data, c.ritardo_breve_mesi) };
  if (tipo === 2) return { fine: addMonths(data, c.ritardo_lungo_mesi) };
  return { fine: addMonths(data, c.insoluto_mesi), max: addMonths(data, c.insoluto_max_mesi) };
}
export const preavvisoRegolare = (preavviso: ISO, iscrizione: ISO) => addDays(preavviso, P.crif.preavviso_giorni) <= iscrizione;
export const fineRichiesta = (data: ISO, rifiutata: boolean) => addDays(data, rifiutata ? P.crif.richiesta_rifiutata_giorni : P.crif.richiesta_giorni);

// ── Protesti (L. 77/1955 art. 4 ; L. 108/1996 art. 17 ; DL 381/1995 art. 3-bis) ──
export function protesto(levata: ISO, pagamento?: ISO) {
  const c = P.protesto, limite = addMonths(levata, c.cancellazione_mesi);
  const pagatoInTempo = !!pagamento && pagamento <= limite;
  const riab = pagamento ? [addMonths(levata, 12 * c.riabilitazione_anni), pagamento].sort()[1] : null;
  return { limite, pagatoInTempo, riabilitazioneDal: pagatoInTempo ? null : riab, finoRegistro: addMonths(levata, 12 * c.registro_anni) };
}

// ── Mutuo (TUB art. 120-quater) ──
export function confrontoMutuo(residuoDebito: number, anni: number, tasso: number, anniNuovi: number, tassoNuovo: number) {
  const n = anni * 12, n2 = anniNuovi * 12;
  const a = rata(residuoDebito, mensileDaTan(tasso), n), b = rata(residuoDebito, mensileDaTan(tassoNuovo), n2);
  return { rataOra: a, rataNuova: b, interessiOra: a * n - residuoDebito, interessiNuovi: b * n2 - residuoDebito, risparmioMese: a - b, risparmioTotale: a * n - b * n2 };
}
