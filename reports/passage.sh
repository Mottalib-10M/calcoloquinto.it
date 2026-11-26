#!/bin/bash
# Passage unique du verrou : contrôles navigateur puis captures. Usage : bash reports/passage.sh <tourNN>
S="$(cd "$(dirname "$0")/.." && pwd)"
Q='[data-boutons]:has(legend:has-text("%s")) button[data-choix="%s"]'
g() { printf "cliquer=$Q" "$1" "$2"; }
exec bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique "$S" auto "$S/reports/test-naif-2026-11-26-$1/captures" \
  --langue=it-IT --site=calcoloquinto.it \
  /it/ /it/cessione-quinto-stipendio/ /it/cessione-quinto-pensionati/ /it/prestiti-cattivi-pagatori/ /it/tassi-di-usura/ /it/sovraindebitamento/ /it/piccolo-prestito-inps/ /it/cancellazione-crif/ \
  --neuf '/it/|taper=#home-quinto-netto=1650|choisir=#home-quinto-durata=96|taper=#home-quinto-taeg=10,5' \
  --neuf '/it/prestiti-cattivi-pagatori/|taper=#outil-usuraOfferta-ricevuto=5000|taper=#outil-usuraOfferta-rata=135' \
  --neuf '/it/cessione-quinto-pensionati/|taper=#outil-pensione-netto=1400' \
         "/it/sovraindebitamento/|$(g 'I debiti nascono' 1)|$(g 'Un giudice' 2)|$(g 'Puoi pagare' 2)|$(g 'Hai beni' 2)"
