// Contrôle SEO lancé avant chaque mise en ligne (voir "build" dans wrangler.jsonc).
// Une seule erreur arrête le déploiement : le site en ligne reste alors inchangé.
// Usage à la main : npm run check:seo (après node scripts/build.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://wilaubio.com';
const HORS_INDEX = ['404.html', 'article.html']; // page d'erreur et ancienne adresse de redirection
const erreurs = [];
const erreur = (page, message) => erreurs.push(`${page} : ${message}`);
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const list = (dir) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.html')).map((f) => (dir === '.' ? f : `${dir}/${f}`));
const urlDe = (f) => (f === 'index.html' ? '/' : `/${f.replace(/\.html$/, '')}`);
const existe = (p) => fs.existsSync(p) && fs.statSync(p).isFile();

const pages = [...list('.'), ...list('blog'), ...list('produits')];
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const articles = JSON.parse(read('data/articles.json'));
const programmes = new Set(articles.filter((a) => a.date && Date.parse(a.date) > Date.now()).map((a) => a.url));
const titres = new Map();
const textes = new Map();

for (const page of pages) {
    const html = read(page);
    const un = (re) => (html.match(re) || [])[1];
    if (!/<html[^>]*\slang="fr"/.test(html)) erreur(page, 'attribut lang="fr" absent');

    for (const [, brut] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try {
            const d = JSON.parse(brut);
            if (d['@type'] === 'Product' && !(d.offers && d.offers.price > 0)) erreur(page, 'données Product sans prix');
        } catch { erreur(page, 'données structurées illisibles'); }
    }
    for (const [, lien] of html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/\s(?:href|src)="([^"]+)"/g)) {
        if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(lien)) continue;
        const chemin = decodeURIComponent(lien.split(/[?#]/)[0]);
        if (!chemin) continue;
        const cible = chemin.startsWith('/') ? path.join(ROOT, chemin) : path.join(ROOT, path.dirname(page), chemin);
        if (chemin !== '/' && !existe(cible) && !existe(`${cible}.html`) && !existe(path.join(cible, 'index.html'))) erreur(page, `lien cassé ${lien}`);
        if (/^(?!.*admin).*\.html$/.test(chemin)) erreur(page, `lien vers une adresse en .html (redirigée) : ${lien}`);
    }
    if (HORS_INDEX.includes(page)) continue;

    const url = SITE + urlDe(page);
    const canoniques = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
    if (canoniques.length !== 1 || canoniques[0] !== url) erreur(page, `canonique incorrecte (${canoniques.join(', ') || 'absente'}), attendu ${url}`);
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) erreur(page, 'page bloquée par noindex');
    const titre = un(/<title>([^<]+)<\/title>/);
    if (!titre) erreur(page, 'titre absent');
    else if (titres.has(titre)) erreur(page, `même titre que ${titres.get(titre)}`);
    else titres.set(titre, page);
    if (!un(/<meta name="description" content="([^"]+)"/)) erreur(page, 'description absente');
    if (!/<h1[\s>]/.test(html)) erreur(page, 'titre H1 absent');
    if (!programmes.has(urlDe(page)) && !sitemap.includes(url)) erreur(page, 'absente du sitemap');

    const corps = (html.match(/<div class="article-body-text">([\s\S]*?)<\/article>/) || [])[1];
    if (corps) {
        const texte = corps.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (/\\[#*]|\{\{/.test(texte)) erreur(page, 'mise en forme abîmée (signes \\#, \\* ou {{ visibles)');
        // Deux articles qui commencent par le même texte = copier-coller oublié.
        const debut = texte.slice(0, 200);
        if (textes.has(debut)) erreur(page, `même texte que ${textes.get(debut)}`);
        textes.set(debut, page);
    }
}
for (const loc of sitemap) {
    const f = loc === `${SITE}/` ? 'index.html' : `${loc.slice(SITE.length + 1)}.html`;
    if (!loc.startsWith(`${SITE}/`) || !pages.includes(f)) erreur('sitemap.xml', `adresse sans page : ${loc}`);
}
if (new Set(sitemap).size !== sitemap.length) erreur('sitemap.xml', 'adresse en double');
const robots = read('robots.txt');
if (/^\s*Disallow:\s*\/\s*$/m.test(robots)) erreur('robots.txt', "bloque l'indexation du site");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) erreur('robots.txt', 'ne cite pas le sitemap');

if (erreurs.length) {
    console.error(`Contrôle SEO : ${erreurs.length} erreur(s), mise en ligne arrêtée.\n- ${erreurs.join('\n- ')}`);
    process.exit(1);
}
console.log(`Contrôle SEO : ${pages.length} pages et ${sitemap.length} adresses du sitemap vérifiées, aucune erreur.`);
