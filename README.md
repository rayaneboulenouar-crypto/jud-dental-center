# JUD Dental Center — site en React

Site du cabinet, fait avec React + Vite.

## Lancer le site sur l'ordinateur

```bash
npm install      # une seule fois : installe React, Vite et Lenis
npm run dev      # ouvre le site sur http://localhost:5173 (se met à jour à chaque modification)
```

## Préparer le site pour l'hébergement

```bash
npm run build    # crée le dossier dist/
```

C'est le dossier `dist/` qu'on met en ligne (Netlify, Vercel, OVH…).

## Où modifier quoi

| Je veux changer…                                  | Fichier                                   |
| ------------------------------------------------- | ----------------------------------------- |
| Téléphone, WhatsApp, note Google, délai du popup  | `src/data/clinic.js`                      |
| Les soins (cartes « Nos soins »)                  | `src/data/services.jsx`                   |
| Les photos avant / après                          | `src/data/beforeAfter.jsx` + `public/images/` |
| Les raisons « Pourquoi nous choisir »             | `src/data/reasons.jsx`                    |
| Les avis Google                                   | `src/data/reviews.jsx`                    |
| Les choix « Type de soin » du formulaire          | `src/data/careTypes.jsx`                  |
| Les articles du blog                              | `src/data/posts.jsx`                      |
| Les questions fréquentes                          | `src/data/faq.jsx` **et** `index.html` (FAQPage) |
| Titre, description et fiche Google (SEO)          | `index.html`                              |
| Une section de la page                            | `src/components/<Section>.jsx`            |
| Les couleurs, tailles, espacements                | `src/styles.css`                          |

Chaque texte existe en français et en arabe : `t("Bonjour", "مرحبا")` ou `{ fr: "…", ar: "…" }`.

## Organisation

```
index.html            SEO : titre, description, fiche Google (JSON-LD), page sans JavaScript
public/               images, robots.txt, sitemap.xml, llms.txt (copiés tels quels)
src/
  main.jsx            point de départ
  App.jsx             la page, section par section
  language.jsx        français / arabe + animation de changement de langue
  scroll.js           défilement fluide (Lenis) et blocage du défilement
  effects.js          animations au défilement (photo, mots, « Nos soins »)
  styles.css          tout le style
  data/               les contenus (textes, avis, questions…)
  components/         une section = un fichier
```
