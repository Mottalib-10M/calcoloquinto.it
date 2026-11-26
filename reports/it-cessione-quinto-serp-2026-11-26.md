# SERP — Cessione del quinto, prestiti INPS, debiti (Italie) — 2026-11-26

**Méthode.** Pas de Chrome pour cette préparation. Le quota de recherche web de la session était épuisé au moment de la
préparation : le relevé repose sur le SERP de l'agent d'étude du 2026-11-25 (recherche web **non géolocalisée en Italie**,
`agents/es-pt-it/RAPPORT.md`, fiche 1), complété le 2026-11-26 par une visite directe (curl) des pages concurrentes citées
pour vérifier qu'elles sont en ligne et ce qu'elles calculent. Pas de capture : **à refaire dans Chrome, géolocalisé en Italie,
avant la mise en ligne** (§2.1).

**Volume (§2.0).** ≈ 126 000 recherches par mois (126 491, `check-volumes.py`, bornes basses 40 000), 22 requêtes-cibles,
KP objetech 2026-11-25 (zone Italie, Italian), liste fermée `it-cessione-quinto-volumes-2026-11-25.csv`.
2 têtes à 10 k – 100 k (cessione del quinto 8,27 €, surroga mutuo 2,35 €), 20 pages à 1 k – 10 k.
Enchère haute : 9,13 € (consolidamento debiti, esdebitazione), 8,43 € (rinnovo), 7,29 € (dipendenti pubblici) ; médiane 4,75 €.
Sans « surroga mutuo », le site tombe à ≈ 95 000 : la page surroga est donc tenue (outil propre : gain de la portabilité, art. 120-quater TUB).

## Top 10 consolidé (requêtes de tête)

| # | Site | Classe | Ce qu'on y voit (2026-11-25/26) |
|---|---|---|---|
| 1 | facile.it | DÉFENDU | Comparateur à forte marque, formulaire de leads, classement daté « luglio 2019 » encore servi. Page non lisible au script le 26 (délai dépassé). |
| 2 | Prêteurs et banques (cessione del quinto) | DÉFENDU / BLOQUÉ | Offres commerciales ; formulaire avant tout résultat. |
| 3 | inps.it | BLOQUÉ | Fiches officielles (piccolo prestito, pluriennale, cessione pensione) et un simulateur derrière l'authentification. |
| 4 | tuttocalcolato.it | CLONE | Calculateur générique de cessione à jour (2026) ; ni rinnovo (art. 39 DPR 180/1950), ni dipendenti pubblici, ni piccolo prestito INPS, ni contrôle du taux de soglia. |
| 5 | leggioggi.it | PRENABLE | Article d'origine 2020 (« Redazione »), calcul à la main, sans outil. |
| 6 | milanofinanza.it | PRENABLE | Article de 2020, URL en 404 à l'étude. |
| 7 | centrofiscale.com, diritto.it | PRENABLE | Textes sans calcul. |
| 8 | avvocaticartellesattoriali.com | PRENABLE (leads) | Blog d'avocat sur l'esdebitazione : fourchettes de coût puis « consulenza riservata », aucun calcul du seuil de l'incapiente (art. 283 CCII). |
| 9 | pmi.it | PRENABLE | Article esdebitazione incapiente (403 au script). |
| 10 | Presse et blogs de crédit | PRENABLE | Articles « 2026 » sans simulateur, chiffres recopiés. |

**Décompte.**
- CLONE : 1 (tuttocalcolato.it), plus le simulateur INPS (BLOQUÉ, réservé aux iscritti).
- Des indépendants (leggioggi, centrofiscale, diritto.it, blog d'avocat) sont classés : le SERP **n'est pas imprenable**.
- Personne ne calcule : la rata massima cedibile avec un pignoramento déjà en cours (art. 68 DPR 180/1950), la date du rinnovo
  (art. 39), le TAEG d'une offre comparé au tasso soglia du trimestre, le seuil de l'incapiente (art. 283 c. 2 CCII), la date de
  sortie d'une segnalazione CRIF (codice di condotta SIC, allegato 2) ou d'un protesto (art. 17 L. 108/1996, art. 3-bis DL 381/1995).

**Décision (§2.1) : GO.** Volume 100 000 – 300 000 et ≤ 3 CLONE.

**Ce qu'on fera de mieux que le clone (tuttocalcolato.it).** Un outil par cas (stipendio, pensione avec trattamento minimo,
statale, rinnovo daté, delega, piccolo prestito INPS au TAEG officiel par âge), contrôle du taux d'usura du trimestre en cours,
version anglaise, sources officielles lues et datées, aucune offre de prêt.

**Réserves dites franchement.**
- YMYL financier ; facile.it et les prêteurs tiennent « cessione del quinto ».
- Volume juste au-dessus du seuil (bornes basses 40 000), dépendant de « surroga mutuo ».
- SERP non géolocalisé et non revu le 26 par moteur (quota épuisé) : à refaire dans Chrome en Italie.
- Monétisation : AdSense crédit possible ; **le site ne vend ni ne recommande aucun prêt** (pas de formulaire de leads).
