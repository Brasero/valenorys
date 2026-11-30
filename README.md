# Valenorys

Application AdonisJS 7, React et TypeScript, avec Inertia en rendu serveur et composants shadcn/ui. L’accueil créatif et la page Noël reprennent la direction claire validée : logo Alliance, crème, graphite et terracotta, signature et offre à 490 €.

## Démarrer

Node.js 24 ou supérieur, npm et les outils de compilation natifs pour SQLite sont nécessaires.

```sh
npm ci
cp .env.example .env
node ace generate:key
node ace migration:run
npm run dev
```

Ouvrir http://localhost:3333. La clé générée reste dans `.env`, exclu de Git. Conserver cette clé lors des redémarrages et des déploiements.

| Adresse            | Contenu                                              |
| ------------------ | ---------------------------------------------------- |
| `/`                | Accueil, concepts interactifs et demande de contact  |
| `/noel`            | Offre de Noël, inclusions, FAQ et formulaire         |
| `/design-system`   | Catalogue vivant des tokens et composants réutilisés |
| `/confidentialite` | Information sur les données collectées               |
| `/sante`           | État du serveur HTTP                                 |

## Vérifier

```sh
npm run check
npx playwright install chromium
npm run test:e2e
```

Les tests serveur utilisent une base distincte et annulent leurs écritures. Les tests navigateur créent leur propre base dans `tmp/`. Aucune adresse de test ne reçoit d’e-mail. La CI exécute les mêmes contrôles, sans déploiement automatique.

## Demandes de contact

Le formulaire valide et enregistre les demandes en SQLite, avec protection CSRF, champ piège et limitation à cinq tentatives par dix minutes. La confirmation signifie que la demande a été enregistrée. **Aucun envoi d’e-mail n’est configuré.**

```sh
node ace inquiries:list --limit=20
```

Cette commande locale affiche les coordonnées et messages : réserver son accès aux personnes autorisées. Aucun accès HTTP public aux demandes n’est fourni. Sauvegarder le fichier `tmp/db.sqlite3` sur un volume persistant avant tout usage réel.

## Production

```sh
npm run build
cd build
npm ci --omit=dev
mkdir -p tmp
# Fournir les variables de .env.example dans l’environnement de production.
node ace migration:run --force
node bin/server.js
```

Configurer `NODE_ENV=production`, `APP_URL`, `HOST`, `PORT`, une clé `APP_KEY` persistante et le nom de la base. La base est résolue dans `build/tmp/` : monter ce dossier sur un volume persistant. Terminer HTTPS au niveau du serveur frontal et définir explicitement les proxys de confiance si nécessaire. Le rendu serveur et les assets compilés sont inclus dans `build/`.

Avant ouverture publique : confirmer le statut HT/TTC des 490 €, le coût du renouvellement après la première année, l’identité et les mentions légales, le contact de confidentialité et la durée de conservation. Compléter la notice de confidentialité avec ces informations. Brancher et tester un service d’envoi d’e-mails si des notifications sont souhaitées. Aucun hébergement public n’est créé par ce dépôt.

## Documentation

- [Design system](docs/design-system.md) : fondations, composants et conventions.
- [Architecture](docs/architecture.md) : organisation, formulaire et campagne.
- [Accessibilité](docs/accessibilite.md) : vérifications et limites de conformité.

Les polices sont auto-hébergées ; leurs licences figurent dans `public/fonts/`. Les illustrations originales sont des concepts fictifs, avec leur provenance dans `public/images/provenance.json`. Les composants shadcn/ui sont sous licence MIT, reproduite dans `THIRD_PARTY_NOTICES.md`. Le code spécifique au projet n’est pas placé sous une licence publique.
