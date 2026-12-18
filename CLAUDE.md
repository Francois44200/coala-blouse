# coala-blouse : site français blousecoala.fr

Ce repo sert **uniquement le site français** https://blousecoala.fr. Le site international (EN et 13 autres langues) est https://coalawear.com, repo `Francois44200/COALA-WEAR`. **Ne jamais réintroduire ici de code multilingue** (i18n, sélecteur de langue, edge function de redirection) : en novembre 2026, Builder avait remplacé ce repo par le site multilingue, ce qui a mis le site FR hors ligne. La version FR de référence est sauvegardée sur la branche `backup/fr-14c200d`.

Produit : COALA, blouse de transfert éditée par Connect Link (Loos, Eurasanté). Boutique : https://shop.connectlink.fr (Shopify, séparée de ce repo).

Builder.io est **abandonné** (déc. 2026) : tout le travail se fait ici, avec Claude Code. Ses fichiers (`AGENTS.md`, `.builder/`) et le serveur Express du template ont été supprimés ; les images sont hébergées dans `public/images/`, plus sur le CDN Builder. **Ne jamais modifier ce site depuis Builder** : son projet est encore relié au repo, et le 3 décembre 2026 un simple ajout de favicon fait dans Builder a écrasé `main` par un force-push, effaçant tout le travail mergé (récupéré depuis la branche `backup/main-2026-12-01`). Si l'historique de `main` ne contient plus `CLAUDE.md`, c'est que Builder a recommencé : prévenir Fred.

## Règles de travail (obligatoires)

- **Jamais de push direct sur `main`.** Une branche par sujet, une PR. Fred vérifie sur la deploy preview Netlify, puis **merge lui-même**. Pas de merge sans demande explicite.
- Une étape à la fois, avec un **récapitulatif fichier par fichier avant chaque commit**.
- **N'invente aucun contenu** : chiffre, témoignage, résultat, certification, partenaire, prix, délai. En cas de doute, signale-le en commentaire `// TODO` (ou `{/* TODO */}` en JSX) et dans la PR.
- Les CTA d'achat pointent **uniquement** vers `https://shop.connectlink.fr`, avec `target="_blank" rel="noopener noreferrer"`. Jamais `coala-9533.myshopify.com`, jamais d'iframe.
- Ne réécris jamais l'historique git (rebase de `main`, force-push, reset) sans le demander.
- N'affiche jamais la valeur d'une variable d'environnement (ni dans une réponse, ni dans un commit, ni dans un log).
- Vérifie toujours sur un build réel (`npm run build:client`) et, après la PR, sur la deploy preview, avant de dire que c'est fait. Chaque merge sur `main` est **publié automatiquement** sur blousecoala.fr.

## Stack et commandes

React 18 + TypeScript, Vite 8, React Router 6 (SPA), Tailwind CSS 3, React Helmet Async, Lucide React. Gestionnaire de paquets : **pnpm** (`pnpm-lock.yaml`, champ `packageManager`). Node ≥ 20.19 (Netlify : Node 22).

```bash
pnpm install --frozen-lockfile
npm run dev            # serveur de dev Vite (port 8080)
npm run build:client   # ce que Netlify lance : build Vite + pré-rendu SEO
npm run typecheck      # tsc
npm test               # vitest
```

`npm run build:client` produit `dist/spa` : `vite build`, puis `build:seo`, qui pré-rend le `<head>` de chaque page dans un fichier HTML. Le `<body>` reste rendu côté client.

## Structure

- `client/App.tsx` : routes FR (`/`, `/la-blouse-coala`, `/j-aide-un-proche`, `/j-equipe-une-equipe`, `/comment-ca-marche`, `/preuves-resultats`, `/questions-sur-coala`, `/faq`, `/a-propos`, `/contact`, `/devis`, `/facture-aides-subventions`, `/vu-sur-instagram`, `/pour-qui`, `/mentions-legales`) ; `/politique-confidentialite` et `/cgv` renvoient vers la boutique.
- `client/pages/*.tsx` : une page par fichier, textes FR directement dans les composants.
- `client/seo/pages.ts` : titles, descriptions, JSON-LD par page ; `client/components/coala/Seo.tsx` : balises Helmet ; `client/seo/prerender.tsx` + `scripts/prerender.mjs` : pré-rendu.
- `client/data/faq.ts` : contenu de la FAQ.
- `client/components/ui/` : seuls les composants réellement utilisés sont gardés (toasts, tooltip). Pour en ajouter un, utiliser shadcn (`components.json`) et ajouter le paquet Radix correspondant.
- `public/images/` : photos et logo du site. Un `og:image` doit être une URL absolue.
- `public/3D/index.html` : visionneuse 3D autonome de la blouse (modèle, three.js et polices intégrés au fichier, ~9 Mo), servie sur https://blousecoala.fr/3D/. **Page non référencée** : `noindex` dans la page et en en-tête HTTP (`netlify.toml`), absente du sitemap et de `llms.txt`, aucun lien depuis le site. Ne pas l'ajouter au sitemap ni la lier sans demande.

## Netlify

- Projet `blouse-coala`, domaine blousecoala.fr (DNS chez OVH), déploie `main` avec publication automatique. Deploy previews sur chaque PR.
- `netlify.toml` : `npm run build:client`, publie `dist/spa`, redirections `/politique-confidentialite` et `/cgv` vers la boutique, fallback SPA `/* → /app.html` (200).
- `public/_redirects` : redirections de l'ancien domaine connectlink.fr vers blousecoala.fr. **Elles ne s'appliquent que si connectlink.fr pointe vers Netlify** ; au 1er décembre 2026, ce domaine est encore servi par l'ancien prestataire (nginx), donc ces règles sont inactives.
- Le repo doit rester **public** : sur l'offre gratuite de Netlify, un repo privé bloque les builds des commits de tout contributeur non membre de l'équipe.

### Formulaires (Netlify Forms)

| Formulaire | Champs | Composant |
|---|---|---|
| `contact` | nom, prenom, email, telephone, profil, objet, message, rgpd, bot-field | `client/pages/Contact.tsx` |
| `devis` | societe, contact, email, adresse, quantite, date, infos, rgpd, bot-field | `client/pages/Devis.tsx` |

- Envoi en `fetch` POST urlencodé sur `/`, honeypot `bot-field`. Notifications e-mail vers contact@connectlink.fr.
- **La version HTML statique cachée de chaque formulaire est dans `index.html`** : c'est elle que Netlify détecte. Tout champ ajouté ou renommé dans un composant doit l'être aussi dans `index.html`, sinon Netlify l'ignore.

## SEO

- Canonical auto-référent sur blousecoala.fr, jamais croisé avec coalawear.com ; `og:url` = canonical.
- JSON-LD : Organization `@id` `https://blousecoala.fr/#organization`, partagé avec coalawear.com (choix voulu) ; Product (page produit), FAQPage (FAQ).
- `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt` sont écrits à la main : les tenir à jour quand une page est ajoutée ou supprimée.
- À faire (état des lieux du 1er décembre 2026, document hors repo) : hreflang réciproques avec coalawear.com, lien « EN » dans la NavBar, coalawear.com dans `sameAs`, ligne dans `llms.txt`.

## Règles éditoriales

- **Promesse** : « La blouse de transfert qui protège celles et ceux qui aident. »
- **Deux parcours** : *J'aide un proche* (particuliers, achat sur la boutique, facture acquittée) et *J'équipe une équipe* (EHPAD, ADMR, services à domicile : devis, démo, revendeurs).
- **Ton** : humain, concret, rassurant, **sans surpromesse médicale**. COALA n'est pas un lève-personne. Réponse calme, jamais polémique, au bad buzz QVEMA.
- **Facture et aides** : ne jamais promettre une prise en charge ; formuler « selon les dispositifs auxquels vous êtes éligible ».
- **Qui porte la blouse** : le site actuel dit que l'aidant ou le soignant la porte et que la personne aidée tient les poignées. Le sujet est marqué « à trancher » côté client : ne pas modifier ce point sans validation.
- Charte : palette `#FFFFFF`, `#F7FAFC`, `#173B66`, `#1D74D8`, `#DCEEFF`, `#243447`, `#E7EDF3`, `#7FB7E8` ; typo Inter / Manrope / Satoshi ; icônes au trait 1,5 px ; photos terrain réelles, duotone bleu léger, pas de stock médical.
- Coordonnées : Connect Link, 70 rue du Docteur Yersin, Bio-incubateur Eurasanté, parc Eurasanté Ouest, 59120 Loos ; contact@connectlink.fr.
- Contenus hérités de connectlink.fr à préserver : 4 piliers produit, mode d'emploi en 7 étapes, partenaires et prix (liste dans l’état des lieux, document hors repo). Ne pas en ajouter sans source.

## Variables d'environnement

`.env` n'est plus versionné. **Aucune variable d'environnement n'est nécessaire** au build ni au site. Si une variable devient nécessaire, ajouter son nom (sans valeur) dans `.env.example` et la valeur dans Netlify (Project configuration → Environment variables).

