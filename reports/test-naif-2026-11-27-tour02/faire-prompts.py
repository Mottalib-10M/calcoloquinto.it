#!/usr/bin/env python3
"""Écrit consigne-commune.txt et prompt-testeur-K.txt du tour 02 (modèle : PROMPT-TESTEURS-MODELE.md de _trame)."""
import os, sys
D = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(D, 'captures')
cas = sys.argv[1:4]  # préfixes des captures de chaque cas, ex. "10" "11" "12-… et 13"
COMMUNE = """Tu joues cette personne qui découvre le site pour la première fois. Dis, en français (cite les textes du site tels quels, en italien), si tout est évident, si le concept est clair, si elle comprend de quoi il s'agit et comment le site peut l'aider, en te basant UNIQUEMENT sur ce qui est visible. Elle lit l'italien, c'est sa langue.

Règles strictes :
- Tu n'as que les captures d'écran et ce contexte. Ne lis aucun code ni aucun autre fichier, pas de web, n'invente pas les intentions du concepteur.
- Avant le site, elle a seulement vu : {AVANT}.
- Captures : {C}. Ouvre avec Read TOUTES les images listées en tête de {C}/lot-testeur-{N}.txt, dans l'ordre : ton cas, l'accueil, le menu et quelques pages. Les images de la « Référence facultative » ne s'ouvrent que pour vérifier un point précis. « -1 » = écran affiché ; « -suiteN » = suite de la même page en faisant défiler (léger chevauchement) ; « -replis » = la même page avec ses replis ouverts (ce qu'on voit en appuyant dessus). Parcours : {C}/parcours.txt.
- Les captures sont figées : ne note pas l'absence d'interaction, c'est le dispositif du test, pas le site.
- Les pages longues sont coupées après 6 écrans (12 pour l'accueil) : la page continue au-delà.
- Voici ce qui a été tapé : {CAS} C'est ce qu'elle verrait elle-même. Appuie ton avis sur ce cas pour ta propre question.
- Pense comme elle : à chaque écran, ce qu'elle croit que c'est, ce qu'elle pense devoir faire, mots ou chiffres incompris, hésitations, ce qui rassure ou inquiète, ce qu'elle risque de rater, incohérences d'un écran à l'autre.

Rapport (franc, précis, citations exactes, pas de complaisance) :
1. Concept : ce qu'elle pense que c'est après 5 s, puis après 2 min ; clair ? pour qui ? quel bénéfice concret ?
2. « Tout le monde peut-il comprendre ? » : verdict, et où ça décroche.
3. Parcours écran par écran (nom du fichier) : compris / coince.
4. Chaque fonction : trouvée ? comprise ? utile ? évidence /5.
5. Enchaînement et navigation.
6. Difficultés classées (8 max) : écran, vécu, recommandation concrète + texte de remplacement si problème de mots.
7. À garder.
8. Notes /10 sur trois lignes séparées au format « Clarté : X/10 », « Facilité : X/10 », « Utilité : X/10 ».
   Grille, à respecter : Facilité 8 = elle trouve son résultat seule en moins d'une minute ; 6 = elle y arrive en hésitant ; 4 = elle abandonne. Clarté 8 = elle sait dès le premier écran ce que fait le site et pour qui ; 6 = elle le comprend après avoir lu plus loin ; 4 = elle ne sait toujours pas. Utilité 8 = la réponse à SA question est là ; 6 = une réponse générale, pas la sienne ; 4 = rien d'utile pour elle.

Écris ton rapport complet (Markdown, titre « Testeur {N} — {NOM} ») dans le fichier {D}/testeur-{N}.md (c'est le seul fichier que tu écris). Ensuite, rends seulement : les trois lignes de notes et la liste courte des difficultés (une ligne chacune)."""
P = [
 ('Paola', "Paola, 45 ans, impiegata in un'azienda privata a tempo indeterminato, 1.650 € netti al mese. Una finanziaria le ha fatto un preventivo di cessione del quinto in 8 anni con TAEG 10,5 %. À l'aise avec son téléphone, ne sait rien des prêts, ne lit pas les longs paragraphes. Sa question : « quanto posso avere e quanto mi costa in tutto? »",
  "le résultat Google « Cessione del quinto: rata massima, capitale e costo »",
  f"les captures {cas[0]}-… sont les siennes : page d'accueil /it/ sur un téléphone neuf, avec stipendio netto 1650, durata 96 mesi et TAEG 10,5 tapés."),
 ('Matteo', "Matteo, 24 ans, magazziniere, segnalato (fiché) pour deux mensualités en retard. On lui propose « 6.000 € » : sur son compte arriveraient 5.000 €, à rendre en 60 rate de 135 €. Très à l'aise avec les apps, il zappe s'il ne comprend pas en quelques secondes. Sa question : « questa offerta è regolare o mi stanno fregando? »",
  "le résultat Google « Prestiti cattivi pagatori 2026: l'offerta è usura? »",
  f"les captures {cas[1]}-… sont les siennes : page /it/prestiti-cattivi-pagatori/ sur un téléphone neuf, avec somma ricevuta 5000 et rata 135 tapés ; « Numero di rate » affichait déjà 60 et le type est resté sur « Prestito personale »."),
 ('Giuseppe', "Giuseppe, 61 ans, pensionato (ex operaio), pensione netta 1.400 € al mese. Un agente gli ha proposto una cessione del quinto decennale ; il a aussi des dettes qu'il n'arrive plus à payer. Téléphone pour WhatsApp et la météo, lit lentement (il lit couramment l'italien), se méfie de l'e-mail et ne comprend pas les sigles. Sa question : « quanto mi resta della pensione? » ; second souci : « che cosa fanno dei miei dati, e chi c'è dietro il sito? »",
  "le résultat Google « Cessione del quinto pensionati »",
  f"les captures {cas[2]}-… sont les siennes : d'abord la page /it/cessione-quinto-pensionati/ sur un téléphone neuf, avec pensione netta 1400 tapée (durée et TAEG laissés tels qu'affichés) ; puis la page /it/sovraindebitamento/ avec ses quatre réponses cliquées : « Vita privata (consumatore) », déjà libéré par un juge « No », peut payer une partie chaque mois « No », a des biens à vendre « No »."),
]
open(os.path.join(D, 'consigne-commune.txt'), 'w').write(COMMUNE)
for n, (nom, portrait, avant, c) in enumerate(P, 1):
    t = COMMUNE.replace('{AVANT}', avant).replace('{CAS}', c).replace('{C}', C).replace('{D}', D).replace('{N}', str(n)).replace('{NOM}', nom)
    open(os.path.join(D, f'prompt-testeur-{n}.txt'), 'w').write(f'PERSONA : {portrait}\n\n{t}\n')
print('ok')
