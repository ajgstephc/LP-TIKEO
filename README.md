# Tikeo — Landing page

Landing page de Tikeo (réservation et paiement en ligne), en Next.js.

- `app/page.tsx` : la page, qui affiche `components/Desktop.tsx` sur ordinateur et `components/Mobile.tsx` sous 820 px de large.
- `app/globals.css` : styles globaux, animations et bascule ordinateur / téléphone.
- `public/logo.svg` : logo Tikeo.

## Lancer en local

```bash
npm install
npm run dev
```

## Déploiement

Hébergé sur Vercel : chaque push sur `main` redéploie automatiquement le site.
