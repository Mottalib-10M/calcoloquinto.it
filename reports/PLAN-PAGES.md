# Plan de pages et paramètres — Cessione del quinto, prestiti INPS, debiti (site n° 23) — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Langues : `it` + `en` (mêmes pages, mêmes outils). Une page = une requête-cible mesurée =
**une question et un outil qu'aucune autre page ne porte**. Chiffres : jamais dans le texte, toujours `params-2026.json` /
`params-2027.json` + moteur testé. **Le site calcule et explique ; il ne vend, ne compare ni ne recommande aucun prêt, aucun
prêteur, aucun avocat** (pas de formulaire de contact commercial, pas de lien d'affiliation).

## Compte de pages

| Bloc | IT | EN | Total |
|---|---|---|---|
| Accueil + 20 pages-outils | 21 | 21 | 42 |
| Service (metodo, chi siamo, linee editoriali, contatti, note legali, privacy, cookie, widget) | 8 | 8 | 16 |
| Racine de redirection, `/embed/` (1 outil) | — | — | 2 |
| **Total** | | | **≈ 60 / 100** |

Personnage d'exemple unique (`params.exemple`, §9.3) : **Marco, 52 ans, dipendente pubblico statale à tempo indeterminato,
netto 1 900 €/mese, nucleo de 3 personnes**, une cessione decennale commencée le 1-3-2022 (rata 350 €), un mutuo de 110 000 €
restant sur 18 ans à 4,2 %, et, pour la page pension, sa pension nette future estimée à 1 500 €.

## Les pages (IT ; EN = même page sous `/en/`)

| # | Slug IT / EN | Requête-cible (tranche, enchère) | La question | L'outil (unique) | Textes |
|---|---|---|---|---|---|
| 0 | `/` | cessione del quinto (10-100 k, 8,27 €) | Quanto posso ottenere con la cessione del quinto? | Netto mensile + durata (≤ 120) + TAEG (défaut : TEGM du trimestre) → rata massima (1/5), capitale ottenibile, totale restituito | DPR 180/1950 art. 1, 5, 52 ; L. 108/1996 art. 2 ; decreto MEF trimestrale |
| 1 | `cessione-quinto-stipendio` / `salary-assignment-garnishment` | cessione del quinto stipendio (1-10 k, 6,91 €) | Ho già un pignoramento: quanto posso ancora cedere? | Netto + quota pignorata → spazio cedibile (2/5 − pignoramento, max 1/5) ; pignoramento après cessione (1/2 − quota ceduta) | DPR 180 art. 68 ; c.p.c. art. 545 |
| 2 | `cessione-quinto-pensionati` / `pension-assignment` | cessione del quinto pensionati (1-10 k, 6,28 €) | Quanto mi resta della pensione dopo la rata? | Pensione netta (+ trattamento minimo si connu) → rata max = min(1/5, netto − minimo), pension restante | DPR 180 art. 1 c. 4-5, 7 ; INPS fiche cessione pensione |
| 3 | `cessione-quinto-dipendenti-pubblici` / `public-employee-assignment` | … dipendenti pubblici (1-10 k, 7,29 €) | Quinquennale o decennale: quanto cambia? | Même rata sur 60 et 120 mois → capital, total, coût en plus | DPR 180 art. 5, 6 |
| 4 | `cessione-quinto-inps` / `inps-assignment-checks` | cessione del quinto inps (1-10 k, 5,47 €) | Il mio contratto passa i controlli INPS? | Pension, rata, durée, TAEG, assurance → 4 contrôles OK/KO | INPS fiche cessione pensione ; DPR 180 art. 1 ; L. 108/1996 |
| 5 | `simulazione-cessione-quinto` / `assignment-loan-simulator` | simulazione cessione del quinto (1-10 k, 5,42 €) | Per questo importo, quale rata e quanto restituisco? | Importo + durée + TAEG → rata, total, coût ; rata ≤ 1/5 du netto ? | DPR 180 art. 5 ; TUB art. 125-sexies |
| 6 | `rinnovo-cessione-quinto` / `renewing-an-assignment` | rinnovo cessione del quinto (1-10 k, 8,43 €) | Da quando posso rinnovare e quanto incasso? | Date de début, durée 60/120, rata, TAEG → première date (2 / 4 ans ; 1 an après extinction), debito residuo, liquidità nouvelle | DPR 180 art. 39 ; TUB 125-sexies |
| 7 | `delega-di-pagamento` / `payment-delegation` | delega di pagamento (1-10 k, 5,35 €) | Cessione + delega: quanto può trattenere la busta paga? | Netto, rata cessione, pignoramenti → delega max (1/5) et plafond global 1/2 | DPR 180 art. 66, 70 ; c.c. art. 1269 |
| 8 | `consolidamento-debiti` / `debt-consolidation` | consolidamento debiti (1-10 k, 9,13 €) | Unire le rate conviene? | Jusqu'à 3 dettes (résiduel, rata, mois) + nouveau prêt (TAEG, durée) → nouvelle rata, coût total avant/après | TUB 125-sexies (indennizzo 1 % / 0,5 %) |
| 9 | `esdebitazione` / `debt-discharge-no-assets` | esdebitazione (1-10 k, 9,13 €) | Rientro nell'esdebitazione dell'incapiente? | Reddito annuo, spese di produzione, componenti → soglia (assegno sociale × 1,5 × scala ISEE) et écart | CCII art. 283 ; DPCM 159/2013 all. 1 ; INPS assegno sociale 2026 |
| 10 | `sovraindebitamento` / `over-indebtedness-procedures` | sovraindebitamento (1-10 k, 1,67 €) | Quale procedura del Codice della crisi fa per me? | 4 boutons (consumatore/professionista, utilità offerta, beni, esdebitazione < 5 ans) → procédure possible | CCII art. 67, 69, 74, 268, 282, 283 |
| 11 | `prestiti-segnalati-crif` / `credit-bureau-records` | prestiti a segnalati crif (1-10 k, 3,81 €) | Quando sparisce la mia segnalazione? | Type (ritardo ≤ 2 rate régularisé, > 2, non régularisé), date → date de fin de conservation | Codice di condotta SIC, all. 2 (Garante) |
| 12 | `cancellazione-crif` / `credit-record-removal` | cancellazione crif (1-10 k, 1,50 €) | La segnalazione è regolare o posso chiederne la cancellazione? | Date du préavis, date de l'inscription, demande refusée → préavis ≥ 15 jours ? demande ≤ 90/180 jours ? | Codice di condotta SIC art. 4 c. 6, all. 2 |
| 13 | `prestiti-cattivi-pagatori` / `loan-offer-usury-check` | prestiti ai cattivi pagatori (1-10 k, 3,53 €) | Questa offerta è usuraria? | Montant reçu, rata, mois, catégorie → TAEG calculé (TRI) vs tasso soglia du trimestre | L. 108/1996 art. 2 ; c.c. art. 1815 ; décrets MEF 2026 |
| 14 | `tassi-di-usura` / `usury-rate-thresholds` | tassi di usura (1-10 k, 1,79 €) | Qual è la soglia per il mio prestito in questo trimestre? | Catégorie + trimestre → TEGM, soglia, formule (×1,25 + 4, écart ≤ 8) | L. 108/1996 art. 2 ; 4 décrets MEF 2026 |
| 15 | `prestito-protestato` / `protested-bill-removal` | prestito a protestato (1-10 k, 4,15 €) | Quando esce il mio protesto dal registro? | Date du protêt, date du paiement → cancellazione (≤ 12 mois), riabilitazione (≥ 1 an), effacement à 5 ans | L. 77/1955 art. 4 ; L. 108/1996 art. 17 ; DL 381/1995 art. 3-bis |
| 16 | `piccolo-prestito-inps` / `inps-small-loan` | piccolo prestito inps (1-10 k, 2,90 €) | Quanto posso avere e quanto pago di rata? | Netto, mensilità 1-4 (ou double), âge → montant brut, rata (TAN 4,25 %), TAEG INPS par âge à l'échéance | Fiche INPS ; tableau TAN/TAEG INPS (1-5-2020) |
| 17 | `prestito-pluriennale-inps` / `inps-multi-year-loan` | prestito pluriennale inps (1-10 k, 2,80 €) | Rata del pluriennale e tetto del quinto | Montant, 5/10 ans, âge, netto → rata (TAN 3,50 %), ≤ 1/5 ?, TAEG par âge | Fiche INPS ; tableau TAN/TAEG |
| 18 | `prestito-inpdap` / `ex-inpdap-loan-renewal` | prestito inpdap (1-10 k, 3,85 €) | Quando posso rinnovare il prestito ex INPDAP? | Type (piccolo 12-48 / pluriennale 60-120), date de début → date de renouvellement (5 rate par année ; 2/4 ans) | Fiches INPS piccolo et pluriennale ; DPR 180 art. 39 |
| 19 | `prestito-dipendenti-pubblici` / `public-employee-loan-compare` | prestito dipendenti pubblici (1-10 k, 5,47 €) | Prestito INPS o cessione in banca: quanto cambia? | Montant, durée, âge, TAEG banque → coût total INPS (TAEG table) vs banque | Fiches INPS ; décret MEF (TEGM cessione) |
| 20 | `surroga-mutuo` / `mortgage-portability` | surroga mutuo (10-100 k, 2,35 €) | Quanto risparmio portando il mutuo in un'altra banca? | Résiduel, années, taux actuel, nouveau taux → rata, économie mensuelle et totale ; 30 jours ouvrés, indemnité 1 %/mois | TUB art. 120-quater |
| 21 | `rinegoziazione-mutuo` / `mortgage-renegotiation` | rinegoziazione mutuo (1-10 k, 2,25 €) | Allungare il mutuo: quanto scende la rata e quanto costa? | Résiduel, années, taux, nouvelles années/taux → rata, intérêts en plus | TUB art. 120-quater c. 5 |

Non retenus en page (enchère < 1,5 € à l'étude) : pignoramento stipendio, pignoramento conto corrente, segnalazione CRIF quanto
dura, decreto ingiuntivo, TFS. Les règles du pignoramento (art. 545 c.p.c.) servent les pages 1, 2 et 7 (texte et outil).

Frontières (§6.5, pas de lien, pas de doublon) :
- **calcolalordonetto.it (PROTÉGÉ)** : stipendio netto, TFR, ferie. Ici on part du **netto déjà connu** (busta paga), jamais de
  calcul lordo → netto ; pas de TFR.
- **ratecartelle.it** : dettes fiscales, rottamazione, saldo e stralcio, pignoramento de l'Agente della riscossione
  (art. 72-ter DPR 602/1973) : exclus ici.
- quantonaspi.it, contipartitaiva.it : sans recoupement.

## Paramètres sourcés (lus sur la source le 2026-11-26)

| Paramètre | Valeur | Source (lue) |
|---|---|---|
| Quota cedibile stipendio | 1/5 du net (net de retenues), durée ≤ 10 ans | DPR 180/1950 art. 5 (normattiva, version en vigueur depuis 1-1-2006) |
| Statali : durées possibles | 5 ou 10 ans | DPR 180/1950 art. 6 |
| Privati / tempo determinato | 1/5, ≤ 10 ans ; CDD : pas au-delà de l'échéance du contrat | DPR 180/1950 art. 52 |
| Pensione | 1/5 net de retenues fiscales, ≤ 10 ans, assurance vie obligatoire, « fatto salvo il trattamento minimo » | DPR 180/1950 art. 1 c. 4-7 (version 6) |
| Pension : exclusions et contrôles INPS | assegni sociali, invalidità civile, etc. exclus ; taux ≤ soglia ; rata ≤ quinto cedibile ; durée ≤ 10 ans | inps.it, « La cessione del quinto della pensione » (mise à jour 22-7-2026) |
| Rinnovo | après 2 ans (quinquennale) / 4 ans (decennale) ; 1 an après une extinction anticipée ; 1re decennale à tout moment | DPR 180/1950 art. 39 |
| Cessione + pignoramento | pignoramento préexistant : cessione ≤ 2/5 − quota pignorata (et ≤ 1/5) ; pignoramento postérieur : ≤ 1/2 − quota ceduta | DPR 180/1950 art. 68 |
| Cessione + delega | total ≤ 1/2 sauf accord de l'administration ; delega trattenuta ≤ 1/5 | DPR 180/1950 art. 66, 70 ; c.c. art. 1269 |
| Pignoramento salaire | 1/5 ; cumul de causes ≤ 1/2 | c.p.c. art. 545 c. 4-5 |
| Pignoramento pension | impignorable : 2 × assegno sociale, minimum 1 000 € | c.p.c. art. 545 c. 7 |
| Somme sur compte | pignorables au-delà de 3 × assegno sociale (accréditées avant le pignoramento) | c.p.c. art. 545 c. 8 |
| Assegno sociale 2026 | 546,24 €/mois × 13 = 7 101,12 €/an | inps.it, fiche Assegno sociale (mise à jour octobre 2026) |
| Assegno sociale 2027 | **non publié** au 26-11-2026 (circulaire INPS de rinnovo attendue en décembre-janvier) | — |
| Trattamento minimo 2026 | **non lu** (site INPS inaccessible au script) : l'outil pension le demande en champ facultatif | à relire |
| Usura : formule | soglia = TEGM × 1,25 + 4 points ; écart ≤ 8 points | L. 108/1996 art. 2 c. 4 |
| TEGM / soglia 2026 (T1, T2, T3, T4) | ex. cessione ≤ 15 000 € : 13,73/21,1625 ; 13,85/21,3125 ; 13,87/21,3375 ; 14,23/21,7875 — tout le tableau dans params | 4 décrets MEF (dt.mef.gov.it, anti_usura/categorie_creditizie), Allegato A |
| TEGM T1 2027 | **non publié** au 26-11-2026 (décret de fin décembre) | — |
| Usura : sanction civile | clause nulle, aucun intérêt dû | c.c. art. 1815 c. 2 |
| Remboursement anticipé | réduction du coût ; indemnité ≤ 1 % (> 1 an restant) / 0,5 % ; aucune si ≤ 10 000 € et total | TUB art. 125-sexies |
| Surroga | sans frais, 30 jours ouvrés, indemnité 1 % du financement par mois de retard | TUB art. 120-quater c. 3, 4, 7 |
| Piccolo prestito INPS | 1 à 4 mensilità nettes, 12-48 rate (double : ≤ 2 par an, ≤ 8 en 48) ; frais 0,5 % ; Fondo rischi par âge ; rinnovo après 5 rate par année de durée | inps.it fiche piccolo prestito (mise à jour 22-10-2026) |
| Pluriennale INPS | 60 ou 120 rate ; rata ≤ 1/5 ; frais 0,5 % ; rinnovo 2 / 4 ans | inps.it fiche pluriennale (mise à jour 30-9-2026) |
| TAN INPS (Gestione unitaria) | piccolo 4,25 %, pluriennale 3,50 % | inps.it, tabella TAN en vigueur depuis 1-5-2020 (PDF) |
| TAEG INPS par âge à l'échéance | ex. annuale 20-65 : 6,91 % … decennale 32-65 : 4,14 % ; jusqu'à 90 ans | inps.it, tabella TAEG GDP (PDF, lu visuellement) |
| Esdebitazione incapiente | une seule fois ; seuil = assegno sociale × 1,5 × paramètre ISEE ; sopravvenienze dans les **3 ans** ; compensi OCC ÷ 2 | CCII art. 283 (version 3, D.lgs. 136/2024) |
| Scala ISEE | 1 ; 1,57 ; 2,04 ; 2,46 ; 2,85 ; + 0,35 par membre | DPCM 159/2013, allegato 1 |
| Procédures | ristrutturazione consumatore (art. 67, falcidia du quinto possible c. 3), ostativi (art. 69 : esdebitato < 5 ans ou 2 fois), liquidazione controllata (art. 268), esdebitazione après 3 ans (art. 282) | CCII |
| CRIF / SIC | préavis ≥ 15 jours avant le 1er retard visible ; régularisé ≤ 2 rate : 12 mois ; > 2 : 24 mois ; non régularisé : 36 mois après l'échéance (max 60) ; demandes : 180 jours / 90 jours si refus | Codice di condotta SIC (Garante, docweb 9141941), art. 4 c. 6, all. 2 |
| Protesto | paiement ≤ 12 mois : cancellazione (Camera di commercio, 20 jours) ; riabilitazione après 1 an (président du tribunal ; giudice di pace à partir du 31-10-2027) ; sinon 5 ans au registre | L. 77/1955 art. 4 ; L. 108/1996 art. 17 ; DL 381/1995 art. 3-bis |

Lu en extrait seulement : TUB art. 125-sexies (comma 4-5 lus, comma 1-3 lus ; note 94-106 lue), codice di condotta SIC (articles
cités seulement). Règlement INPS des prêts (PDF scanné, JBIG2) : non lu, la table du Fondo rischi n'y a pas été trouvée ; on
utilise à la place le tableau TAEG officiel par âge.
