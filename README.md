# solo-assistance

Site vitrine de **Solo Assistance**, société d'assistance aux personnes vivant seules au Togo.
« Briser la solitude, renforcer le lien »

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement
npm run build    # version de production dans dist/
```

## Organisation

- `src/data.js` : tous les textes du site (formules, services, articles, offres, documents…)
- `src/pages/` : une page par fichier (Accueil, Qui sommes-nous, Nos formules, Conseils, Ressources, Recrutement, Contact)
- `src/components/` : sections et éléments réutilisables (bandeau, packs, logo…)
- `public/images/` : photos ; `public/docs/` : documents PDF

## À compléter avant la mise en ligne

- Coordonnées (téléphone, email) et fichiers PDF réels dans `public/docs/`
- Envoi du formulaire de contact (aujourd'hui : ouverture de la messagerie)
- Hébergement : rediriger toutes les adresses vers `index.html` (application React à pages multiples)
