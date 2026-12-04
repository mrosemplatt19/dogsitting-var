# Site vitrine — dogsitting pour bouledogues français dans le Var

Site statique (HTML + CSS + un peu de JS), sans dépendance externe, sans backend,
sans cookie ni tracker. Préparé pour GitHub Pages.

```
index.html          page unique (sections ancrées)
css/styles.css      styles
js/main.js          menu mobile, galerie, formulaire
assets/img/*.webp   11 photos (≈ 950 Ko au total, chargement différé)
```

## 1. À compléter avant mise en ligne

Tous les textes à remplir sont visibles dans la page : ils apparaissent entre crochets,
soulignés en pointillés (classe `.todo`). Recherchez `data-todo` dans `index.html`.

| Où | Quoi |
|---|---|
| Section « Qui je suis » | votre prénom, votre commune |
| Section Services | les 4 tarifs, la durée des balades, le supplément trajet |
| Section Secteur | votre commune + les 6 communes desservies |
| Section Avis | les 3 témoignages (nom, commune, période) — aucun avis n'est inventé |
| FAQ | les conditions d'annulation |
| Contact | téléphone, e-mail, délai de réponse |
| Pied de page | assurance professionnelle |

Le formulaire n'envoie rien à un serveur : il ouvre la messagerie du visiteur avec un
message prérempli. Remplacez l'adresse cible à deux endroits :

1. `index.html` → `<form ... data-mailto="contact@exemple.fr">`
2. `index.html` → lien `mailto:` dans la section Contact

## 2. Photos

Photos d'illustration sous licence Creative Commons (BY 2.0 / CC0), créditées en pied de page :
br1dotcom, Ndecam, Carlos Varela, Horia Varlan, claralieu, Artur Malinowski, Eco-Pup,
ChuckThePhotographer (via Openverse / Flickr).

**Remplacez-les par vos propres photos** dès que possible : ce sont elles qui inspirent confiance.
Format conseillé : WebP, 1400 px de large, qualité 80.

## 3. Tester en local

```bash
cd ~/projects/dogsitting
python3 -m http.server 8080
# http://127.0.0.1:8080
```

## 4. Mettre en ligne (GitHub Pages)

```bash
gh repo create dogsitting-var --public --source=. --remote=origin --push
gh api repos/<utilisateur>/dogsitting-var/pages -X POST -f source[branch]=main -f source[path]=/
```

Le fichier `.nojekyll` est présent : les dossiers commençant par `_` ne posent pas de problème.

## 5. Accessibilité et performance

- contrastes vérifiés (texte ≥ 4,5:1 sur fond crème et sur fond sauge),
- navigation clavier complète, lien d'évitement, focus visible,
- `prefers-reduced-motion` respecté,
- `alt` sur chaque image, formulaire étiqueté, `aria-expanded` sur le menu,
- aucune police distante (polices système) → pas de requête bloquante,
- images en WebP avec dimensions déclarées, `loading="lazy"` sauf le visuel d'accueil.

## 6. Ce que le site ne promet pas

Aucune mention de soins, de surveillance médicale ou de garde vétérinaire :
la FAQ renvoie explicitement vers le vétérinaire du propriétaire.
