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
