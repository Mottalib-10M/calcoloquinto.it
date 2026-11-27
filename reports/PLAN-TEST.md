# Plan de test — calcoloquinto.it (site n° 23) — écrit le 2026-11-26

Site italien (it + en) : cessione del quinto, prêts INPS, dettes. Rien n'a encore été vu dans un navigateur : ce plan sert à la phase de test. Le site calcule et explique ; il ne vend ni ne recommande aucun prêt.

## Réglages
- Port : **6523** (`npm run preview`, hôte 127.0.0.1).
- `--langue=it-IT` (les trois personas lisent l'italien ; `/en/` existe, non testé par les personas).
- `--site=calcoloquinto.it`
- Dossier des captures : `reports/test-naif-AAAA-MM-JJ/captures/`
- Commande (sous le verrou, après les contrôles navigateur) :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/calcoloquinto.it 6523 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/calcoloquinto.it/reports/test-naif-AAAA-MM-JJ/captures \
  --langue=it-IT --site=calcoloquinto.it \
  /it/ /it/cessione-quinto-stipendio/ /it/cessione-quinto-pensionati/ /it/prestiti-cattivi-pagatori/ /it/tassi-di-usura/ /it/sovraindebitamento/ /it/piccolo-prestito-inps/ \
  --neuf '/it/|taper=#home-quinto-netto=1650|choisir=#home-quinto-durata=96|taper=#home-quinto-taeg=10,5' \
  --neuf '/it/prestiti-cattivi-pagatori/|taper=#outil-usuraOfferta-ricevuto=5000|taper=#outil-usuraOfferta-rata=135|taper=#outil-usuraOfferta-mesi=60' \
  --neuf '/it/cessione-quinto-pensionati/|taper=#outil-pensione-netto=1400' \
         '/it/sovraindebitamento/|cliquer=[data-boutons]:nth-of-type(1) button:nth-of-type(1)|cliquer=[data-boutons]:nth-of-type(2) button:nth-of-type(2)|cliquer=[data-boutons]:nth-of-type(3) button:nth-of-type(2)|cliquer=[data-boutons]:nth-of-type(4) button:nth-of-type(2)'
```

## Gestes de capture sur ce site
- **Identifiants** : accueil `#home-quinto-<champ>` ; pages `#outil-<outil>-<champ>`. Outils : `quinto` (accueil), `stipendio`, `pensione`, `statali`, `controlliInps`, `simulazione`, `rinnovo`, `delega`, `consolidamento`, `esdebitazione`, `sovraindebitamento`, `crif`, `cancellazioneCrif`, `usuraOfferta`, `soglie`, `protesto`, `piccolo`, `pluriennale`, `inpdap`, `confrontoInps`, `surroga`, `rinegoziazione`.
- **Boutons** (`[data-boutons] button`) : seulement les choix sans valeur d'avance. `/it/sovraindebitamento/` : 4 questions (1re : « Vita privata (consumatore) » / « Lavoro autonomo o piccola impresa » ; les 3 autres : « Sì » puis « No »). `/it/prestiti-segnalati-crif/` : « Che cosa è segnalato » (3 boutons). Geste : `cliquer=[data-boutons]:nth-of-type(N) button:nth-of-type(K)`. À VÉRIFIER sur la première capture : le sélecteur `:nth-of-type(N)` suppose que les quatre `fieldset` sont frères ; sinon, cliquer par texte.
- **Listes** (`select`) : durées (`choisir=#home-quinto-durata=96`, valeurs 24 à 120 par pas de 12), type de prêt (`#outil-usuraOfferta-cat`, 0 à 5 ; 2 = prestito personale, valeur d'avance), mensilità, trimestre. Dix listes courtes gardent une valeur d'avance (avertissements de `check-simulateurs`, choix non décisifs).
- **Dates** : champs `type="date"`, à taper `AAAA-MM-JJ` (`taper=#outil-cancellazioneCrif-preavviso=2026-03-02`). Jamais vus dans un navigateur.
- **Nombres** : sans séparateur de milliers ; décimale à la virgule en italien (`10,5`).
- **Replis** : chaque page a une capture « -replis » (détails, sources, texte de fond, FAQ).

## Un cas par persona (à écrire dans la consigne de chaque testeur)
Valeurs attendues sorties du moteur le 2026-11-26 (4e trimestre 2026).

### 1. Cœur de cible — Paola, 45 ans, impiegata in un'azienda privata, tempo indeterminato
1.650 € netti al mese. Una finanziaria le ha fatto un preventivo di cessione del quinto in 8 anni con TAEG 10,5 %. Sa usare il telefono, non sa nulla di prestiti, non legge i paragrafi lunghi. A vu avant : le résultat Google « Cessione del quinto: rata massima, capitale e costo ».
- Page : `/it/` ; tapé : `#home-quinto-netto = 1650`, `#home-quinto-durata = 96`, `#home-quinto-taeg = 10,5`.
- Attendu : « Capitale che questa rata ripaga » **21.728 €** ; rata massima **330,00 €** ; totale restituito **31.680 €** ; costo del prestito **9952 €** ; tasso soglia di usura **16,3500 %** (pas d'alerte : 10,5 < seuil) ; lien « Vedi i tassi soglia di tutte le categorie → ».
- Sa question : « quanto posso avere e quanto mi costa in tutto ? »

### 2. Pressé — Matteo, 24 ans, magazziniere, segnalato per due rate in ritardo
On lui propose « 6.000 € » ; sur le compte arriveraient 5.000 €, à rendre en 60 rate de 135 €. Zappe s'il ne comprend pas en quelques secondes. A vu avant : le résultat Google « Prestiti cattivi pagatori 2026: l'offerta è usura? ».
- Page : `/it/prestiti-cattivi-pagatori/` ; tapé : `ricevuto = 5000`, `rata = 135`, `mesi = 60` ; type laissé sur « Prestito personale ».
- Attendu : « Costo annuo effettivo dell'offerta (TAEG) » **23,03 %** ; soglia di usura **19,1000 %** ; alerte « Con questi numeri il costo supera la soglia di legge. Prima di firmare fai verificare il contratto… » ; totale che restituisci **8100 €** ; lien vers les seuils.
- Sa question : « questa offerta è regolare o mi stanno fregando ? »

### 3. Senior méfiant — Giuseppe, 61 ans, pensionato (ex operaio), lit couramment l'italien
Pensione netta 1.400 € al mese. Un agente gli ha proposto una cessione del quinto decennale. Téléphone pour WhatsApp et la météo, lit lentement, se méfie de l'e-mail et des sigles. A vu avant : le résultat Google « Cessione del quinto pensionati ».
- Page 1 : `/it/cessione-quinto-pensionati/` ; tapé : `#outil-pensione-netto = 1400` (durée 120 mois et TAEG laissés sur l'exemple).
- Attendu : « Pensione che ti resta ogni mese » **1120,00 €** ; rata massima **280,00 €** ; capitale **21.676 €** ; totale restituito **33.600 €** ; alerte sur le trattamento minimo (champ facultatif, non rempli) ; lien « Rifai i controlli dell'INPS sul contratto → ».
- Page 2 (boutons) : `/it/sovraindebitamento/` : « Vita privata », déjà libéré « No », peut payer « No », biens « No » → « Esdebitazione dell'incapiente », lien « Calcola la soglia di reddito → ».
- Sa question : « quanto mi resta della pensione ? » ; second souci : « che cosa fanno dei miei dati, e chi c'è dietro il sito ? » (pied de page, Privacy, Chi siamo dans les « -replis »).

## À relire soi-même avant de lancer les testeurs
1. Les trois captures de cas : la valeur tapée est affichée et le résultat a changé (plus « Marco, 1900 € »).
2. Les pages à verdict (`sovraindebitamento`, `crif`, `cancellazioneCrif`, `protesto`, `usuraOfferta`, `controlliInps`) montrent « Inserisci i tuoi dati per vedere la risposta. » tant que rien n'est saisi : dire aux testeurs que c'est voulu.
3. Montants de 4 chiffres sans point (« 9952 € ») à côté de « 21.728 € » : c'est la règle italienne d'Intl ; à juger sur capture.
4. L'en-tête tient-il à 1 024 px ; le menu ☰ s'ouvre-t-il ; les tableaux larges (TAEG INPS par âge, seuils par trimestre) défilent-ils sur 390 px.
5. Le lien sous le résultat (`data-lien-reponse`) est présent sur les 22 outils.

## Mise à jour du 2026-11-27 (portage des correctifs D, D3, D4)
- Commande : `bash reports/passage.sh tourNN` (un seul passage du verrou, `check-puis-captures.sh --sans-statique`, port `auto`, captures dans `reports/test-naif-2026-11-27-tourNN/captures`).
- Boutons : `[data-boutons]:has(legend:has-text("…")) button[data-choix="<valeur>"]` (sovraindebitamento : 1 = Sì / Vita privata, 2 = No / Lavoro autonomo). Les listes de plus de 5 options (durées, type de prêt) restent des `<select>` (`choisir=#…=<valeur>`).
- Ce qui change à l'écran : réponse en gros pour les outils à verdict (offre, contrôles INPS, procédure, CRIF, protêt) avec le seuil en ligne secondaire ; « Passo successivo » sous chaque résultat ; lignes du résultat = l'argent (au plus 3), barème dans « Dettagli » ; exemple de Marco étiqueté « Esempio: » dans le paragraphe sous l'outil, caché à la première saisie ; champ « Trattamento minimo » retiré ; plus de lien « Quanto posso ottenere » sur les pages dettes et CRIF ; éditeur visible sous le pied de page.
- Attendu, cas 1 (accueil, 1650 €, 96 mois, 10,5 %) : « Quanto puoi ricevere (circa) » ~21.728 €, rata 330,00 €, costo ~9.952 €, totale 31.680 €.
- Attendu, cas 2 (offre 5000 / 135 / 60) : réponse « 23,03 %: sopra la soglia di 3,93 punti », soglia 19,10 %, costo 3.100 €, totale 8.100 €, passo successivo = esposto Banca d'Italia.
- Attendu, cas 3 (pension 1400) : « Pensione che ti resta » 1.120,00 €, rata 280,00 €, passo successivo = comunicazione di cedibilità ; sovraindebitamento → « Esdebitazione dell'incapiente » avec lien « Calcola la soglia ».
