import type { Locale } from './routes';
const it = {
  updatedOn: 'Aggiornato il', editorialPolicy: 'Politica editoriale', contactLabel: 'Contatti', reviewedBy: 'Verificato da',
  skipToContent: 'Vai al contenuto', mainNav: 'Navigazione principale', breadcrumbLabel: 'Percorso', breadcrumbHome: 'Home', menuOpen: 'Apri il menu',
  faqTitle: 'Domande frequenti', relatedCalculators: 'Pagine e calcoli collegati', sourcesTitle: 'Fonti', writtenBy: 'Scritto da',
  asOf: 'Valori per', lastUpdated: 'valori verificati il', footerValidated: 'Fonti: DPR 180/1950, codice di procedura civile, legge 108/1996 e decreti trimestrali del MEF, Testo unico bancario, Codice della crisi, schede INPS, citate in ogni pagina', footerBrowser: 'Senza registrazione · nessuna email né telefono · risultato subito · gratis',
  footerDisclaimer: 'Sito indipendente pubblicato da Radif Partners. Non siamo una banca, una finanziaria, un mediatore creditizio né uno studio legale: non proponiamo né consigliamo prestiti, non raccogliamo contatti e non riceviamo commissioni. I calcoli applicano le norme e i valori pubblicati per il 2026 (e il 2027 quando usciranno); il contratto, l’INPS o il giudice possono decidere diversamente. I risultati sono indicativi e non sono una consulenza finanziaria o legale.', footerPopular: '', notFound: 'Questa pagina non esiste.',
  readMore: 'Continua a leggere',
};
const en: typeof it = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: Presidential Decree 180/1950, Code of Civil Procedure, Law 108/1996 and the Treasury’s quarterly decrees, Consolidated Banking Act, Business Crisis Code, INPS guidance, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a bank, lender, credit broker or law firm: we offer or recommend no loan, collect no contact details and take no commission. The calculators apply the rules and the figures published for 2026 (and 2027 once released); your contract, INPS or a court may decide otherwise. Results are estimates only, not financial or legal advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : it; }
