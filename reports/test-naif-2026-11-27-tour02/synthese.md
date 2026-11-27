# Synthèse — calcoloquinto.it — tour 02 (2026-11-27, après portage des correctifs D, D3, D4)

Version testée : 8a91627 (voir version.txt). Captures : passage du 2026-11-27 17:03, sortie 0, 122 images, 0 erreur JS, un lot de 40 images par testeur.
Consigne de l'éditeur (brief du portage) : un seul tour, aucune correction après le tour. Chaque difficulté est donc « non retenu pour ce tour » ; la raison dit « à corriger » quand la remarque est fondée.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — Paola (salariée, 1.650 €, TAEG 10,5 %) | 8 | 8 | 8 |
| 2 — Matteo (fiché, offre 5.000 €) | 7 | 8 | 8 |
| 3 — Giuseppe (retraité, 1.400 €, dettes) | 7 | 8 | 7 |
| **Moyenne** | **7,3** | **8,0** | **7,7** |
| Tour 01 (avant portage) | 7,7 | 7,0 | 7,7 |

## Difficultés

| Difficulté | Décision |
|---|---|
| T1 — après saisie, rien ne situe son TAEG 10,5 % face au seuil 16,35 % (seuil caché dans « Dettagli ») | non retenu pour ce tour — à corriger : ligne secondaire « Soglia di usura: 16,35 % » sous le gros chiffre (head) |
| T1 — l'aide du TAEG dit encore « Valore di esempio… cessioni oltre 15.000 € » après sa saisie | non retenu pour ce tour — à corriger : aide plus courte, sans « valore di esempio » |
| T1 — « Passo successivo » sur la clause nulle : juridique, pas une action concrète | non retenu pour ce tour — à corriger : « Prima di firmare, chiedi il contratto e confronta il TAEG con questo calcolo » (source à relire : TUB art. 124) |
| T1/T2 — « Hai già un'offerta? Controllala → » petit lien facile à rater sur l'accueil | non retenu pour ce tour — à corriger : entrée visible sur le premier écran de l'accueil |
| T1 — phrase « È la somma che questa rata ripaga al TAEG indicato… » tordue | non retenu pour ce tour — à corriger : « Spese e assicurazioni sono già dentro il TAEG » |
| T1 — l'intro promet le tasso soglia « subito », il est dans un repli | non retenu pour ce tour — à corriger avec la ligne secondaire du seuil |
| T1 — menu : « Stipendio e pignoramento » attire les salariés ; pas d'entrée pour la calculette principale | non retenu pour ce tour — à corriger : libellé de menu |
| T1 — mur de liens juste après le résultat repousse la FAQ | non retenu pour ce tour — mise en page de la trame, pas propre au site |
| T2 — « 23,03%: sopra la soglia di 3,93 punti » : ni « TAEG » ni « usura », 3,93 lu comme le seuil | non retenu pour ce tour — à corriger : « TAEG 23,03%: 3,93 punti sopra la soglia di usura » |
| T2 — étape suivante (esposto, ABF) vise quelqu'un qui a déjà signé ; pas de « non firmare » | non retenu pour ce tour — le site ne donne pas de conseil d'achat ; étape avant signature à écrire sur source lue |
| T2 — « clausola nulla, restituisci solo il capitale » caché dans « Dettagli » | non retenu pour ce tour — à corriger : phrase courte sous la réponse quand le TAEG dépasse (c.c. 1815, déjà lu) |
| T2 — accueil sans rien pour lui au premier écran | non retenu pour ce tour — même correction que l'entrée « Controlla un'offerta » |
| T2 — « Tipo di prestito » sans aide pour classer son offre | non retenu pour ce tour — aide présente (« Cambia la soglia di legge… ») mais insuffisante : à préciser |
| T2 — étape suivante longue, deux institutions, sans lien | non retenu pour ce tour — à corriger : phrase plus courte |
| T2 — « 19,10% » dans le résultat, « 19,1000% » dans le texte de la page | non retenu pour ce tour — à corriger : même format dans les textes des pages (pct 4 décimales dans content/) |
| T2 — « Come funziona » : césure « ri-/cevi », jargon TEGM, flussi, accertamento | non retenu pour ce tour — à corriger : texte simplifié ; césure des lignes de la trame |
| T3 — page pension sans lien vers la page dettes alors qu'il a des dettes | non retenu pour ce tour — à corriger : lien « Hai debiti che non riesci a pagare? » (sans pousser à emprunter) |
| T3 — « Esdebitazione dell'incapiente » et « OCC » non expliqués sous le résultat | non retenu pour ce tour — à corriger : une ligne d'explication (CCII 283, déjà lu) |
| T3 — « Dettagli » de la page dettes décrit les autres procédures | non retenu pour ce tour — à corriger : détails propres à l'issue |
| T3 — « No » à « puoi pagare » alors que la pension permet 280 € : aucune mise en garde sur une cessione avec des dettes | non retenu pour ce tour — à examiner : aucune règle lue ne l'interdit ; une mise en garde serait un conseil |
| T3 — « trattamento minimo » / « integrate al minimo » font douter | non retenu pour ce tour — à corriger : phrase simple (valeur 2026 non lue sur source officielle) |
| T3 — éditeur : société de Clermont-Ferrand sans personne | non retenu pour ce tour — choix de l'éditeur (identité légale du portefeuille) |
| T3 — « comunicazione di cedibilità » non expliqué | non retenu pour ce tour — à corriger : « il documento INPS con la rata massima » (déjà dans la phrase, à placer en tête) |
| T3 — accueil écrit pour les salariés (« busta paga ») | non retenu pour ce tour — à corriger : lien « Sei in pensione? » (déjà relevé au tour 01) |

## Limites du dispositif
Aucun testeur n'a ouvert la « Référence facultative » : T1 n'a pas vu la page « Controlla un'offerta ». Les lots (40 images) commencent par l'accueil et non par le cas du testeur (ordre de decoupe.py).
