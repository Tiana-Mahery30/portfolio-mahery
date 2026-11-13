#!/usr/bin/env bash
# Usage : depuis le dossier du portfolio  ->  bash apply.sh
set -e
[ -f index.html ] || { echo "index.html introuvable : lance ce script depuis le dossier du portfolio."; exit 1; }
[ -f projects.js ] && [ -f projects.css ] || { echo "projects.js / projects.css manquants dans ce dossier."; exit 1; }
cp index.html index.html.bak-projects
python3 - << 'PY'
import re, sys
p = 'index.html'
s = open(p, encoding='utf-8').read()
if 'projectsGrid' in s:
    sys.exit('Déjà appliqué (projectsGrid présent). Rien à faire.')

# 1) Remplace les 3 images statiques par la grille générée par projects.js
s, n = re.subn(r'<div class="img-work-container">.*?</div>\s*</div>\s*</div>\s*(?=<div class="service-container)',
               '<div class="projects-grid" id="projectsGrid"></div>\n        </div>\n\n        ', s, count=1, flags=re.S)
if n != 1: sys.exit('Bloc img-work-container introuvable, rien modifié.')

# 2) Rend le bouton VIEW ALL PROJECT fonctionnel
old = '<a class="view-all-link">'
if old not in s: sys.exit('Lien view-all-link introuvable, rien modifié.')
s = s.replace(old, '<a class="view-all-link" id="viewAllBtn" href="#projectsGrid" role="button">', 1)

# 3) CSS + JS
old = '<link rel="stylesheet" href="style.css">'
if old not in s: sys.exit('Balise style.css introuvable, rien modifié.')
s = s.replace(old, old + '\n    <link rel="stylesheet" href="projects.css">', 1)
s = s.replace('</body>', '    <script src="projects.js" defer></script>\n\n</body>', 1)

open(p, 'w', encoding='utf-8').write(s)
print('OK : index.html mis à jour (sauvegarde : index.html.bak-projects)')
PY
