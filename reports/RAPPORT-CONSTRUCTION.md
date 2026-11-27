# Rapport de construction — calcoloquinto.it (site n° 23) — 2026-11-26

## État exact
- 64 pages HTML : 22 pages-outils × 2 langues (it, en) = 44, 8 pages de service × 2 = 16, 2 embed, racine, 404. 48 pages indexables.
- `npm run build` : OK (64 pages). `npx vitest run` : 189 tests, 8 fichiers, tous verts. `npm run check:statique` : exit 0 (check-snippets 0 écart, check-seo 0, check-unique 0 paire trop proche, check-trame 0, check-liens 0, check-sources 39 sources 0 morte, check-regles 0 KO (trame 54 % vs tramitecalc.com), check-motcle 0/44). 10 avertissements check-simulateurs (listes courtes réglées d'avance : durées/mensilità avec valeur d'exemple, choix non décisifs, laissés en liste).
- Infrastructure reprise d'arbeitnehmerrechner.de (de→it). Moteur `src/lib/engine/calc.ts`, paramètres `src/data/params-2026.json`, 22 mini-simulateurs `src/lib/minis/`.
- Icône propre « 1/5 » (vert/rouge italiens), copiée dans `_trame/icones-propres/calcoloquinto.it.svg`.
- git init + commit local, pas de remote.

## Paramètres sourcés (lus le 2026-11-26)
DPR 180/1950 art. 1, 2, 5, 6, 39, 52, 54, 66, 68, 70 ; c.p.c. 545 ; c.c. 1269, 1815 ; L. 108/1996 art. 2, 17 ; L. 77/1955 art. 4 ; DL 381/1995 art. 3-bis ; TUB 120-quater, 125-sexies ; CCII art. 67, 69, 268, 282, 283 ; DPCM 159/2013 all. 1 (Normattiva) ; 4 décrets MEF usura 2026 (dt.mef.gov.it) ; INPS assegno sociale 2026, piccolo prestito, pluriennale, cessione pensione, tables TAN et TAEG (1-5-2020) ; codice di condotta SIC (Garante). Voir PLAN-PAGES.md.

## À relire / non vérifié
- Trattamento minimo 2026 : non lu (site INPS en JS) → champ facultatif dans l'outil pension.
- Table Fondo rischi INPS : non trouvée (PDF scanné) ; on utilise la table TAEG officielle par âge.
- Table TAEG INPS lue visuellement (image du PDF) : à relire.
- Esdebitazione incapiente : lecture du seuil comme part de maintien = pratique OCC, à confirmer.
- 2027 : assegno sociale 2027 et TEGM T1 2027 non publiés au 26-11-2026 → à ajouter à parution (params + `mef2027q1`). La page prestiti-cattivi-pagatori cite la source fixe `mef2026q4` : à basculer.
- SERP non géolocalisé (quota de recherche épuisé) : à refaire dans Chrome en Italie. Volumes page par page : non mesurés.
- Pages de contenu rédigées par 4 sous-agents sur un brief commun (faits juridiques bornés) ; relecture juridique humaine recommandée, en particulier prestiti-cattivi-pagatori, sovraindebitamento, esdebitazione.
- Pas de test navigateur (conformément au brief).

## Ce qui reste
- Achat du domaine (lot de 15), DNS, déploiement, remote.
- Registre `_trame/icones-drapeau.txt` : la ligne « calcoloquinto.it it CQ » doit passer à « propre » (non modifié à la main, règle du brief) ; tant que ce n'est pas fait, `check-icones-drapeau.py` signalera un écart.
- Mise à jour trimestrielle des soglie (fin décembre 2026 pour T1 2027).

## Défauts de factory rencontrés
- `_template` sans `i18n/routes.ts`, `nav.ts`, `ui.ts` : à copier d'un autre site.
- `content.test.ts` (copié d'arbeitnehmerrechner.de) : le test « aucun nombre ≥ 100 » rejette les numéros de loi italiens (« legge 108 ») ; filtre ajouté pour legge/DPR/art./n.
- `lib/mini-specs.ts` charge tout `minis/*.ts` sauf `_*` : un fichier de test non préfixé y serait enregistré comme mini (nommé `_minis.test.ts` ici).
- `check-trame.py` : le motif de disclaimer ne reconnaît pas « non sono consulenza » ni « not advice » seuls.
- `new-site.py` inscrit un symbole de bandes (CQ) alors que §19.1 exige un dessin propre : la bascule vers « propre » n'a pas de commande.

---

# Relecture avant tests — 2026-11-26

Textes officiels relus le 2026-11-26 et gardés dans `reports/sources-lues/*.txt` (une source par fichier, URL en première ligne ; scripts `lire.py`, `lire2.py`). Trois relectures phrase par phrase par sous-agents (lecture seule), vérifiées ensuite sur le texte ; corrections appliquées par moi et par deux d'entre eux (le troisième a vu son écriture refusée : j'ai appliqué ses corrections moi-même).

## Confirmé (source lue, mot pour mot)
- Assegno sociale 2026 : 546,24 €/mois, 7 101,12 €/an — inps.it, fiche Assegno sociale (« L'importo dell'Assegno per il 2026 è pari a 546,24 euro »).
- Les 32 TEGM 2026 (8 catégories × 4 trimestres), dates d'application, majorations de mora 1,9 / 3,1 — 4 décrets MEF, Allegato A, couche texte des PDF (dt.mef.gov.it). Seuil 15 000 € de la cessione : « fino a 15.000 / oltre 15.000 ».
- Formule du seuil (¼ + 4 points, écart ≤ 8) — L. 108/1996 art. 2 c. 4 ; plafond de 8 points vérifié sur le revolving (16,07 → 24,0700).
- Table TAEG INPS (36 valeurs, âges minimaux, 90 ans) et TAN 4,25 % / 3,50 % — PDF INPS, **couche texte** (plus seulement « à l'œil »).
- Échelle ISEE 1 ; 1,57 ; 2,04 ; 2,46 ; 2,85 ; + 0,35 — DPCM 159/2013 all. 1 (version en vigueur au 1-1-2026).
- DPR 180/1950 art. 1, 5, 6, 39, 52, 54, 66, 68, 70 ; c.p.c. 545 ; c.c. 1269, 1815 ; c.p. 644 ; DL 394/2000 art. 1 ; TUB 120-quater, 125-sexies, 128-bis ; CCII 67, 69, 74, 77, 268, 279, 280, 282, 283 ; L. 77/1955 art. 4 ; L. 108/1996 art. 17 ; DL 381/1995 art. 3-bis (normattiva.it) ; code de conduite SIC art. 5 c. 6, art. 9, all. 2 (garanteprivacy.it, docweb 9141941) ; fiches INPS cessione pensione, piccolo prestito, pluriennale.

## Corrigé selon la source (cas importants)
- **3 URL de sources fausses** : `~art120-quater`, `~art125-sexies`, `~art3-bis` ouvraient les art. 120, 125 et 3 ; forme correcte sans tiret (`~art120quater`…). Les pages citaient donc le mauvais article.
- **Esdebitazione incapiente (art. 283 c. 2)** : la loi compare au seuil le revenu « dedotte le spese di produzione del reddito e quanto occorrente al mantenimento ». L'outil ne déduisait pas le mantenimento et le texte invoquait une « pratique des OCC » sans source : champ « Spese per vivere » ajouté, mention retirée (pages, accueil, méthode). Suites sur 3 ans réécrites (dette de nouveau exigible sur les utilités nouvelles, déclaration annuelle, un prêt n'est pas une utilité).
- **Sovraindebitamento** : l'esdebitazione dell'incapiente vaut pour toute personne physique (l'outil la refusait au non-consommateur) ; déjà libéré dans les 5 ans ou 2 fois → ni ristrutturazione (art. 69) ni concordato minore (art. 77), et la liquidation ne libère pas forcément (art. 280) ; art. 282 n'est plus « di diritto » (titre et texte de 2024) ; créancier : pas d'ouverture **sous** 50 000 € et débiteur insolvent ; moratoire « fino a due anni dall'omologazione », intérêts légaux.
- **Usure** : le TAEG au-dessus du seuil n'est plus affiché comme « usurario » mais comme signal à faire vérifier (la loi compare un taux hors impôts et taxes, art. 644 c.p.) ; moment de la convention (DL 394/2000) ; seuils à 4 décimales comme l'Allegato A ; ligne « Calcolo » juste quand l'écart de 8 points joue.
- **CRIF** : préavis de 15 jours « dalla spedizione » (pas de la réception), art. 5 c. 6 (pas art. 4) ; 12/24 mois depuis l'enregistrement de la régularisation, sous condition ; 90 jours depuis l'enregistrement de l'issue ; réponse sous un mois ; l'ABF n'est pas dans le code.
- **Protêts** : riabilitazione = payé + aucun autre protêt + un an, presidente del tribunale **ou atto notarile**, puis demande de cancellazione ; giudice di pace au 31-10-2027 = modification reportée (note 24), pas le texte en vigueur ; 5 ans « dalla data della registrazione » (l'outil dit « non prima del »).
- **Cessione** : TFR (art. 52 : le quinto ne s'y applique pas, la page disait l'inverse) ; art. 39 (l'année d'attente est une exception dans les 2/4 ans) ; art. 70 ne vise pas les pignoramenti ; art. 68 (cession notifiée) ; art. 6 limité à l'État ; liste INPS complète des pensions exclues ; contrôles INPS selon la fiche.
- **Remboursement anticipé** (125-sexies) : phrase italienne inversée sur les 10 000 € ; plafond « intérêts restants » ajouté au moteur ; exemptions complètes ; réduction du coût étendue à tous les coûts.
- **Surroga** (120-quater) : 30 jours ouvrés depuis la demande du client à la nouvelle banque ; conditions convenues avec la nouvelle banque (la durée peut changer) ; rinegoziazione « senza spese » dans le cas de l'art. c. 5.
- **INPS** : doppia mensilità (la page disait « quattro mensilità sono il tetto ») ; TAEG « indicativi » selon l'INPS ; « Rata equivalente INPS » dans le comparatif ; Fondo rischi « varia » ; IPOST = autre table.
- **Paramètres** : seuil 15 000 € lu dans `usura.limite_cessione` (HomePage, textes, aide du champ) ; source `mefCorrente` = décret du trimestre du build (plus de `mef2026q4` en dur dans les pages) ; nouveaux paramètres sourcés (`sovraindebitamento`, `rimborso.soglia_mesi`, `crif.risposta_*`, `protesto.esecuzione_giorni`, `inps.doppia_*`…) ; nombres écrits en lettres remplacés par les paramètres dans les pages relues.

## Retiré (non trouvé dans une source lue)
« Pratique des OCC » ; « l'INPS non dà corso alla trattenuta » ; « INPDAP soppresso nel 2012 » ; « sans avoir à prouver un dommage », notaire et impôts de la surroga ; « I passaggi, in pratica » ; « se cambi lavoro » et « doppio quinto » (delega) ; jurisprudence sur la mora ; « gli assegni seguono una disciplina propria » ; « spesso un errore di procedura » ; conseils d'achat (« conviene », « non firmare », motifs d'emprunt, « Risparmio con il prestito INPS »).

## Non lu / à relire par un humain
- **Trattamento minimo 2026** : page INPS non trouvée (URL devinées en 404) → aucun chiffre à l'écran, champ facultatif.
- **Fondo rischi INPS** : table non lue → aucun chiffre à l'écran.
- Version **antérieure** de l'art. 125-sexies (contrats déjà signés) ; portée de l'art. 39 pour salariés privés et retraités ; art. 13, 23, 69 du DPR 180 ; art. 115 TUB ; règlement d'application du registre des protêts ; base de mesure du seuil de 15 000 € (capital ou somme reçue).
- L'ABF comme voie après réclamation écrite : lu sur arbitrobancariofinanziario.it (hors liste des domaines officiels), cité via TUB 128-bis.
- Titres/H1 statiques avec « cinque o dieci anni » ; exemples de quelques outils en `def:` hors `params.exemple`.
- 2027 : assegno sociale et décret T1 2027 à ajouter fin décembre ; après le 1-1-2027 sans mise à jour, les pages diraient encore « in questo trimestre » avec les valeurs du T4 2026.
- SERP géolocalisé et volumes : inchangés (non faits).

## Lecture du HTML produit
Accueil + 6 pages par langue. Corrigé : interface italienne au « Lei » (« Scelga », « Inserisca ») alors que les textes tutoient ; un outil sans étape suivante (protesto) ; sigles développés dans les libellés (TAEG, TAN, SECCI, TEGM, OCC) ; « nucleo » → « famiglia » ; citation d'article dans un résultat (delega). Aucun reste d'un autre site.

## État
`npm run build` : 64 pages. `npx vitest run` : 189 tests verts. `npm run check:statique` : exit 0 (10 avertissements « liste courte réglée d'avance », inchangés). Plan de test : `reports/PLAN-TEST.md`.

## Défauts de factory nouveaux
- URL Normattiva des articles « bis/quater/sexies » : le tiret (`~art120-quater`) renvoie l'article de base sans erreur ; `check-sources` ne peut pas le voir (page 200).
- Normattiva ne sert le texte des actes à annexe (DPR 180, codes) que par `/atto/caricaArticolo` avec la session : un simple GET ne « lit » rien.
- Le test « aucun nombre ≥ 100 » se contourne en écrivant les nombres en lettres (« quindicimila », « centoventi », `12 * 10`).
- `libelles-trame.ts` (it) mêle « Lei » et « tu ».

# Phase de test — tour 01 (repris le 2026-11-27 après coupure)
- Fait avant la coupure : correctif C porté (ca98e2a), alerte cachée sans saisie (1ab8380), statique vert sur 1ab8380, passage navigateur + captures sorti à 0 (00:46, 120 images, 0 erreur JS). Rien refait : aucun changement de `src/` depuis, captures relues (cas 10 à 13 : haut de page, valeurs tapées, résultats attendus du PLAN-TEST).
- Testeurs (opus, un par persona, son cas tapé) : Paola 8/7/8, Matteo 8/7/8, Giuseppe 7/7/7 → moyennes Clarté 7,7, Facilité 7,0, Utilité 7,7. Seuil atteint.
- `check-test-naif.py` : 0 défaut, VALIDÉ ; version testée 1ab8380.
- À corriger plus tard (non fait, consigne « un seul tour ») : « Margine sotto la soglia — » quand le TAEG dépasse le seuil ; « Trattamento minimo 0 € » affiché ; libellé « Capitale che questa rata ripaga » ; coût en euros absent ; verdicts « Inserisci i tuoi dati » malgré l'exemple rempli ; lien « Quanto posso ottenere con il quinto? » sur les pages dettes ; éditeur peu visible dans le pied de page.
- Défaut de factory : avec 120 images, les testeurs perdent les premières captures de leur mémoire de travail (2 sur 3 le signalent). Le modèle de consigne place parcours.txt « dans le dossier » alors que captures.mjs l'écrit dans captures/.

# Portage des correctifs D, D3, D4 (2026-11-27) — tour 02
## État
- Commit 8a91627 : fusion trois voies (base banc-D 6bc88c2, trame = _trame HEAD = 3072a6b pour _template). Conflits résolus à la main : NumberField (placeholder du site + margeUnite), format.ts (trame), libelles-trame.ts (trame + ligne it au « tu », verdictAttente « Questi numeri sono un esempio… »), mini-specs.ts (chargeur du site + cache DEJA), MiniSim.tsx (trame + DateField, prop cta, navy-700, date dans valeurAffichee), test 26c (trame ; clés « pensione.netto »… ajoutées à params.exemple.valeurs). Scripts D2 copiés ; check:statique complété (check-charte, check-reste-autre-site, relever-statique).
- 22 specs : étape suivante (texte tiré de reports/sources-lues : TUB 125-bis c.6, 128-bis c.3-bis, 120-quater ; fiche INPS cessione (comunicazione di cedibilità), piccolo (domanda online, 803 164, 30 jours), pluriennale ; CCII 68, 269, 283 c.3 ; codice SIC art. 9 ; L. 77/1955 art. 4 ; L. 108/1996 art. 17 ; DL 394/2000 ; c.c. 1269 ; DPR 180 art. 39) ; `reponse` pour les 6 outils à verdict ; lignes = argent (≤ 3), barème dans « Dettagli » (`dett`) ; `dateExemple` (jours) sur toutes les dates ; `decisif` sur le type de prêt et « Hai pagato ».
- Reproches tour 01 traités : coût en euros (« Quanto ti costa », « Quanto puoi ricevere (circa) ») ; « Margine sotto la soglia — » remplacé par la réponse « 23,03 %: sopra la soglia di 3,93 punti » ; champ « Trattamento minimo » retiré (note + comunicazione di cedibilità) ; verdictAttente reformulé ; SECCI/TEGM retirés des aides, seuils en 2 décimales (4 si le décret en a) ; outil d'offre renommé « Controlla un'offerta » au menu + lien depuis le résultat de l'accueil ; lien « Quanto posso ottenere » retiré des pages des groupes debiti et crif ; éditeur visible hors repli du pied ; « I numeri che scrivi restano sul tuo telefono » (vérifié : aucun fetch, GA4/Clarity vides, updateURL jamais appelé, URL jamais écrite).
- Exemple de Marco marqué <!--ex--> dans 14 résumés + accueil (exempleEnLigne).
- Build 64 pages, tsc 0, vitest 246/246, check:statique 0. Passage navigateur + captures : sortie 0, 122 images, 0 erreur JS, 3 lots.
- D6 (libellé du repli) NON porté : passage déjà dans la file du verrou quand il est arrivé.
- Tour 02 : testeurs opus lancés le 27/11 (reports/test-naif-2026-11-27-tour02).
- Tour 02 terminé : Paola 8/8/8, Matteo 7/8/8, Giuseppe 7/8/7 → Clarté 7,3 · Facilité 8,0 · Utilité 7,7 (tour 01 : 7,7 / 7,0 / 7,7). check-test-naif : 0 défaut. Synthèse : reports/test-naif-2026-11-27-tour02/synthese.md. Arrêt (aucune correction après le tour).
