# Journal SEO — WiLAU BIO

Historique des actions menées dans le cadre de l'objectif : 10 nouveaux clients en 3 mois (01/09/2026 → 01/12/2026). Contexte permanent du projet : voir [CLAUDE.md](CLAUDE.md).

## 2026-12-30 — Audit SEO en 23 points (comparaison JP Solaire) + corrections

Constat Search Console : 60 pages indexées ; 54 doublons « autre page avec balise canonique correcte » ; aucun sitemap visible dans la liste. L'indexation n'est plus le frein : le travail porte sur le classement et la présence locale.

- **Titres des 33 fiches** : champ `titre_seo` (produit + besoin), prix ajouté automatiquement.
- **Articles** : karité réécrit (mise en forme abîmée, affirmations adoucies) ; sommeil réécrit (il contenait le texte de l'article « assiette ») ; nouvel article des prix, avec `{{prix:slug}}` remplacé par le prix de la fiche.
- **Présence locale** : adresse Titi Garage, horaires et lien d'avis Google sur la page contact ; adresse et horaires dans les données structurées ; nom WiLAU BIO dans le H1 de l'accueil.
- **Technique** : `robots.txt` avec le sitemap, page 404, copie `workers.dev` désactivée, liens internes sans `.html`, lien fixe vers `/promotions`.
- **Contrôle avant mise en ligne** : `scripts/check-seo.mjs` arrête le déploiement en cas d'erreur.
- **Mesure** : événement GA4 `contact` (paramètres `canal`, `zone`, `libelle`, `langue`) ; messages WhatsApp qui mentionnent le site.
- **À faire côté humain** : « Always Use HTTPS » dans Cloudflare, envoi du sitemap, événement clé et dimensions dans GA4, fiche Google, avis, annuaires.

## 2026-11-29 — Audit visuel « portfolio GoLead Forge » (20 points) + promotion de fin d'année

- **Promotion (19-29/11)** : page fixe `/promotions` (content/promotion.md, rubrique « Promotion » du CMS), 25 produits jusqu'au 5 janvier 2027 inclus, Pack Beauté du cabinet de Yaoundé. Lien « Promos » dans le menu, badge, prix barrés et message WhatsApp « promotion » gérés par js/main.js : tout disparaît seul après la date de fin.
- **P1** : menu lisible avant défilement (voile sombre), héros de l'accueil recomposé (photo entière dans un cadre), badge promo réduit à une pastille sur mobile et masqué sur ordinateur, en-tête qui ne masque plus le haut des pages ni les ancres.
- **P2** : contraste AA du texte sur fond sombre, bannières d'articles sans texte (infographies déplacées dans le corps), bandeau CTA réparé (image de fond inexistante).
- **P3** : cartes de blog 16:10 en cover, formulaire de contact réparé, photos produit dans la grille promo, 4 produits dans « Nos Essentiels ».
- **P4** : Font Awesome remplacé par des SVG intégrés (scripts/icons.mjs), images redimensionnées, width/height + lazy automatiques via le générateur.
- **P5** : 60 fichiers renommés sans espaces, image de partage 1200×630 (`og-wilau-bio.jpg`) + twitter:card, meta keywords supprimée. Données structurées laissées conformes à la décision du 2026-09-01 (une adresse : Yaoundé ; zone servie : Douala + Yaoundé).
- En suspens : suppression des ~230 images inutilisées de assets/ (~35 Mo, jamais chargées par les pages) — à valider par l'utilisateur.

## 2026-10-21 — Recherche de mots-clés + catalogue mobile épuré

- Recherche AnswerThePublic enregistrée dans `mots-cles-seo.md` (29 mots-clés, priorités). Sujet le plus recherché : taches brunes / hyperpigmentation (≈ 2 100 + 875 recherches/mois), puis bienfaits du beurre de karité (≈ 1 500).
- Cartes du catalogue simplifiées à la demande de l'utilisateur (trop chargées sur mobile) : photo, nom, prix, bouton « Voir la fiche » (la commande WhatsApp reste sur chaque fiche).

## 2026-10-20 — Fiches produits, blog statique, CMS réparé (reprise du projet sur un nouveau poste)

Contexte : reprise du projet sur un autre PC, avant un passage à un travail 100 % téléphone (voir `GUIDE-TELEPHONE.md`).

- **33 fiches produits** (une page par produit, sur le modèle du site JP Solaire) : `/produits/<slug>`, générées depuis `content/produits/*.md`. Chaque fiche : titre, prix, bouton WhatsApp, présentation, atouts, ingrédients clés (uniquement ceux lisibles sur les étiquettes ou déjà publiés), pour qui, conseils d'utilisation, comment commander, produits liés, articles liés. Données structurées Product + BreadcrumbList. **Textes à faire valider par WiLAU** (voir CLAUDE.md, points ouverts).
- **Catalogue `produits-services.html` désormais en HTML statique** (avant : généré en JavaScript, invisible pour Google), avec lien vers chaque fiche. Au passage : le catalogue en ligne était **cassé depuis le 27/09** (les 4 catégories s'affichaient écrasées en colonnes étroites) — corrigé en CSS.
- **Articles du blog en pages statiques** `/blog/<slug>` (avant : `article?file=...` rendu en JavaScript, mal indexé), avec BlogPosting, fil d'Ariane, produits cités et « À lire aussi ». Les anciennes adresses redirigent. La liste du blog ne dépend plus de l'API GitHub (≈ 9 s de chargement avant, limite de 60 requêtes/heure) : elle est dans la page, et `data/articles.json` gère la publication programmée.
- Titres d'articles tronqués sur la liste (titres longs sur deux lignes dans le frontmatter) : corrigé.
- **Article de test « Mon premier article test » supprimé** (il était visible publiquement).
- **CMS `/admin` migré** de Decap + Netlify Identity (plus fonctionnel depuis la sortie de Netlify) vers **Sveltia CMS + connexion GitHub**, comme JP Solaire. Nouvelle collection « Fiches produits ».
- **Déploiement** : `wrangler.jsonc` lance `node scripts/build.mjs` avant chaque mise en ligne (vérifié en simulation `wrangler deploy --dry-run`). Le pipeline automatique fonctionne (les articles des 25/09 et 05/10 sont bien en ligne).
- **Maillage interne** : les articles existants pointent maintenant vers les fiches des produits cités (au lieu de la page catalogue) ; accueil → fiches Potion Magique et Pack Diamond.
- **5 nouveaux articles programmés** (un par semaine) : peau grasse et pores (27/10), peau sensible (03/11), teint uniforme du corps (10/11), pellicules et cuir chevelu (17/11), idées cadeaux pour les fêtes (24/11).
- Sitemap : 54 URL (pages + 33 fiches + articles publiés).

Rattrapage du journal (actions déjà en ligne, non journalisées) : article peau mature (25/09), SEO page produits avec Schema.org Produit/FAQ/Breadcrumb (27/09), article cernes (05/10).

**À faire côté humain** : faire valider les fiches par WiLAU ; tester la connexion à `/admin` ; dans Search Console, soumettre à nouveau `sitemap.xml` et demander l'indexation de `/produits-services` et de quelques fiches ; partager les fiches et articles sur la page Facebook.

## 2026-09-18 — Publication programmée du blog

`js/main.js` filtre désormais les articles dont le champ `date:` du frontmatter est dans le futur : ils restent dans `content/blog/` (donc visibles/éditables dans le CMS) mais n'apparaissent sur `blog.html` qu'une fois leur date atteinte, et un accès direct par lien à un article non encore publié affiche un message d'attente au lieu du contenu. La liste est aussi désormais triée du plus récent au plus ancien. Permet d'écrire plusieurs articles à l'avance et de les dater pour un rythme de publication régulier sans intervention manuelle à chaque fois. Testé en conditions réelles avec un article factice daté de 2099 (confirmé absent de la liste), puis retiré.

## 2026-09-10 — Google Business Profile en ligne + 2 nouveaux articles

- **Google Business Profile vérifié et publié** : fiche "WiLAU BIO" à Yaoundé (Titi Garage), catégorie Institut de beauté, zone desservie Douala + Yaoundé, horaires tous les jours 08:00-20:00. Lien d'avis : `https://g.page/r/CXY28l3MMXA4EAI/review`.
- Message de sollicitation d'avis rédigé pour la cliente (sans demande explicite de note, conforme aux règles Google contre le "review gating").
- Photo de couverture recommandée : `assets/images/wilau site 9.webp` (photo hero de l'accueil, trois clientes + gamme produits, déjà utilisée sur le site — cohérence visuelle site/fiche).
- Nouvel article : *"Comment stimuler la pousse des cheveux afro ?"* (2026-09-10), image `pack-faithy-wilau-bio.webp`, renvoie vers le Sérum Active Pousse Faithy.
- Sitemap mis à jour avec les 2 nouveaux articles CMS.

## 2026-08-27 — Audit initial + corrections Mois 1 (technique)

**Diagnostic** : le site n'était quasiment pas indexé par Google (`site:wilaubio.com` ne remontait rien). Causes principales : balises SEO incomplètes hors accueil, blog/boutique générés en JavaScript sans contenu statique de secours, ~20,5 Mo d'images non compressées, aucune fiche Google Business Profile.

**Corrections appliquées** (commit `f4a69ad` et précédents, déployés sur Cloudflare Pages) :

- Sitemap complété avec les 3 pages d'articles manquantes (`article-cacao.html`, `article-hydratation.html`, `article-exfoliation.html`).
- Title / meta description / canonical (non-www) / Open Graph ajoutés sur `produits-services.html`, `a-propos-contact.html`, `blog.html` (seule l'accueil en avait auparavant).
- `js/main.js` : ajout d'un cache local (localStorage, 20-30 min) pour le blog et les articles, afin de réduire les appels à l'API GitHub (limitée à 60 requêtes/heure sans authentification) et fiabiliser l'affichage.
- 122 images converties en WebP (24,76 Mo → 6,02 Mo, -75,7 %), toutes les références mises à jour dans le HTML/JS/Markdown. Au passage, correction de 4 images produits cassées par une casse de fichier incorrecte (`18.JPG`, `8.JPG`, `13.JPG`, `91.JPEG`).
- Script Netlify Identity retiré de l'accueil (seule page publique qui le chargeait encore) — conservé dans `/admin` uniquement.
- Lien "Site conçu par GoLeadForge Agency" ajouté en pied de page (8 pages publiques).

## 2026-08-27 — Corrections design/forme

- **Police d'accueil** : `index.html` chargeait Cinzel + Great Vibes (jamais utilisées en CSS) au lieu de Playfair Display (utilisée partout via `--font-heading`) → titres de l'accueil en police de secours générique. Corrigé.
- **CSS dupliqué / media query cassée** : bloc `.testimonials` défini deux fois dans `style.css` (le premier était mort, supprimé). Dans `responsive.css`, les règles du slider témoignages et du zoom des photos produits n'étaient enfermées dans **aucune** media query suite à une accolade mal placée — elles s'appliquaient à toutes les tailles d'écran, y compris desktop (slider forcé en taille mobile, images produits zoomées à 125 % même sur grand écran). Ré-encapsulé correctement dans `@media (max-width: 400px)` et `@media (max-width: 768px)`.
- **Contraste du gold sur fond clair** : le orange de marque (`#F39200`) utilisé comme texte sur fond crème/blanc ne passait pas le seuil WCAG AA (~2,4:1). Ajout d'une variante `--color-gold-deep: #A85D00` (~4,9:1) appliquée au texte gold sur fond clair uniquement ; le orange vif d'origine est conservé sur les fonds sombres (hero, bandeaux, footer) où le contraste était déjà bon.

## 2026-09-01 — CLAUDE.md, journal, correction de l'adresse (avec retour en arrière partiel)

- Création de `CLAUDE.md` (contexte permanent du projet) et de ce journal.
- Première passe : remplacé toutes les mentions "Douala" par "Yaoundé" sur tout le site, en comprenant (à tort) que l'entreprise n'opérait qu'à Yaoundé.
- Correction suite au retour de l'utilisateur : l'entreprise est légalement basée à Yaoundé, mais la majorité de l'activité et de la clientèle (instituts de beauté partenaires) est à Douala. **Les deux villes doivent rester visibles sur le site** (title, meta description, mots-clés, Open Graph, footers de `index.html`, `produits-services.html`, `a-propos-contact.html`, `blog.html`) — restaurées à "Douala & Yaoundé".
- Seules les données à adresse physique unique restent sur Yaoundé : `geo.position`/`ICBM` (coordonnées 3.8480, 11.5021), `geo.region` (`CM-CE`), et Schema.org `addressLocality`. Le champ Schema.org `areaServed` liste bien Douala + Yaoundé (zone couverte, pas une adresse). La fiche Google Business Profile (à créer) pointera uniquement sur Yaoundé, seule adresse physique vérifiable.
- Statut Netlify Identity / `netlify.toml` : encore à vérifier avec l'utilisateur, non traité.

## 2026-09-01 — Renommage SEO des 33 images produits

Les 33 photos produits portaient des noms non descriptifs (`31.png`, `18.JPG`, `gamme diva.jpeg`...) — mauvais pour le référencement Google Images. Renommées d'après le nom réel du produit (visible sur le flacon / utilisé dans le catalogue), au format `nom-du-produit-wilau-bio.webp` (ex. `serum-potion-magique-wilau-bio.webp`), via `git mv` pour conserver l'historique. Toutes les références mises à jour dans `js/main.js`, `index.html`, `produits-services.html`, `content/blog/*.md`.

**Incident et correction** : le script de remplacement automatique a d'abord corrompu 5 références par correspondance partielle involontaire (un nom court comme `9.webp` retrouvé *à l'intérieur* d'un autre nom de fichier existant comme `wilau site 9.webp` ou `22.webp`). Détecté et corrigé avant tout commit : les 33 fichiers renommés et toutes leurs références ont été revérifiés un par un (existence sur disque + résolution correcte), plus un test en conditions réelles (serveur local, requêtes réseau, 0 erreur 404).

## 2026-09-01 — Correction de 3 photos produits mélangées (bug antérieur au renommage)

Signalé par l'utilisateur : les photos de "Gel Trésor Exfoliant", "Masque Argile Blanche" et "Crème de visage Shine" affichaient les mauvais produits. Cause identifiée : le dossier `assets/images` contenait, pour les numéros 8, 13, 18 et 19, **à la fois** un `.jpg` et un `.png` du même nom (ex. `8.jpg` et `8.png`, deux photos totalement différentes). `productsData` dans `js/main.js` ciblait volontairement le `.JPG` pour ces produits (`8.JPG`, `13.JPG`, `18.JPG`), mais lors de la conversion WebP du Mois 1, les deux fichiers se sont écrasés l'un l'autre en `8.webp`/`13.webp`/`18.webp` (même nom de sortie) — c'est la version `.png` (sans rapport) qui a survécu à l'écrasement.

Corrigé en régénérant les 3 fichiers `.webp` concernés directement depuis leur source `.jpg` d'origine, toujours présente sur disque. Vérifié en direct (dimensions naturelles de l'image chargée, correspondant à la source jpg). Le fichier `19.jpg`/`19.png` a le même doublon mais n'est utilisé nulle part dans le catalogue — laissé tel quel.

## 2026-09-02 — Déploiement en panne depuis 20 jours, réparé + déploiement manuel + incident de sécurité corrigé

**Découverte** : aucun des push effectués depuis le début du projet n'était réellement en ligne. `wilaubio` est un **Cloudflare Worker** (pas un projet "Pages" classique malgré ce que suggérait la doc), relié à `camelDOUMTSOP/wilau-bio-pro-site-CMS-now` via la fonctionnalité "Workers Builds" (déploiement = `npx wrangler deploy`). La connexion Git était déconnectée côté Cloudflare, et le dépôt n'avait aucun fichier `wrangler.jsonc` — or `wrangler deploy` exige un fichier de config avec un `name` correspondant au nom du Worker dans le dashboard, donc même une fois la connexion réparée, le build échouait.

**Corrections** :
- Création de `wrangler.jsonc` (name: `wilaubio`, assets servis depuis la racine du dépôt).
- L'utilisateur a reconnecté le dépôt Git côté dashboard (bouton "Gérer" dans Paramètres → Build).
- Déploiement manuel effectué directement depuis le poste local via `wrangler login` + `wrangler deploy`, le temps de fiabiliser le pipeline automatique (un jeton de build au nom d'un autre projet client restait à vérifier — statut à confirmer).

**Incident de sécurité découvert et corrigé dans la foulée** : le premier déploiement manuel a exposé **tout le dossier `.git`** (historique complet du dépôt, y compris les objets git) comme fichiers publics sur le site — `wilaubio.com/.git/config` était accessible. Corrigé en ajoutant un fichier `.assetsignore` à la racine (exclut `.git`, `.wrangler`, `.claude`, `node_modules`, `package.json`, `wrangler.jsonc`, `netlify.toml`). Vérifié après redéploiement : `.git/config` et `.git/HEAD` renvoient bien 404.

**Piste explorée et abandonnée** : `html_handling: "none"` dans `wrangler.jsonc` pour éviter que `/page.html` redirige (307) vers `/page` — a cassé l'accès à la racine `wilaubio.com/` (404). Retiré immédiatement ; le comportement par défaut (redirection `.html` → sans extension) est conservé, ce n'est pas une régression par rapport à avant.

**Reste à faire** : vérifier pourquoi le jeton de build Cloudflare porte le nom d'un autre projet ("le-site-de-dr-fouenang-propre-sans-cms") et s'assurer qu'un futur `git push` redéclenche bien un build automatique réussi (pas encore testé après la reconnexion).

## 2026-09-05 — Nouvel article + balisage complet + fix indexation Search Console

- Nouvel article de blog : "Comment traiter naturellement les taches brunes et unifier son teint" (image `wilau img 4.webp`, produit mis en avant : Lotion Green Moon).
- Balises meta/canonical/OG ajoutées sur les 3 pages d'articles statiques restantes.
- `js/main.js` pose désormais dynamiquement description/canonical/OG sur chaque article du CMS (title déjà fait précédemment).
- **Google Search Console était déjà configuré** (propriété de domaine `sc-domain:wilaubio.com`) — découverte en cours de session. Diagnostic : 4 pages indexées / 6 non indexées, dont 5 classées "Page avec redirection".
- **Cause trouvée** : le sitemap et les balises canonical pointaient vers les URLs en `.html`, alors que Cloudflare redirige automatiquement (307) ces URLs vers leur équivalent sans extension (`html_handling` par défaut = `auto-trailing-slash`). Corrigé : canonical, og:url et sitemap.xml pointent maintenant vers l'URL finale sans `.html`. Vérifié : les URLs sans extension renvoient bien 200 directement.
- Reste à faire côté utilisateur : redemander l'indexation des pages concernées dans Search Console (Inspection de l'URL → Demander une indexation).

## Constat non résolu — à traiter par retouche photo (hors code)

Les photos produits ont un cadrage très inégal (certaines remplissent toute la vignette, d'autres flottent minuscules dans un grand cadre blanc). Le CSS ne peut pas corriger ça proprement pour 33 produits différents — nécessite un recadrage des photos sources.

## Reste à faire — Mois 1 (bloqué sur action humaine, pas du code)

Ces actions demandent la création/vérification de comptes externes (identité réelle requise) — je ne peux pas les faire à la place de l'utilisateur :

- [x] Créer et vérifier la fiche Google Business Profile — en ligne depuis le 2026-09-10 (Yaoundé).
- [x] Créer Google Search Console, valider la propriété, soumettre le sitemap — déjà configuré (constaté le 2026-09-05).
- [ ] Créer Bing Webmaster Tools (import depuis Search Console).

## Mois 2

- [x] Pages HTML statiques par article de blog (fait le 2026-10-20).
- [x] Données structurées BlogPosting par article (fait le 2026-10-20). FAQ avec balisage FAQPage : déjà sur produits-services.
- [x] Maillage interne articles ↔ produits (fait le 2026-10-20, automatique via les liens `/produits/...`).
- [x] Une page par produit (fait le 2026-10-20).
- [ ] Exploitation de la page Facebook (62 000+ abonnés) comme levier de trafic vers le site — actuellement sous-exploitée.

## Mois 3 (à venir)

- Avis Google, annuaires camerounais, témoignages clients en texte (actuellement uniquement en images).
