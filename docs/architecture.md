# Architecture

## Socle

AdonisJS 7 sert les pages et traite les demandes. React et TypeScript composent le frontend, Inertia transporte les données et les erreurs sans API REST séparée. Tuyau et la génération de routes Adonis fournissent les noms de routes typés au formulaire. Vite compile séparément le navigateur et l’entrée de rendu serveur `inertia/ssr.tsx`.

Les contrôleurs restent courts : `PagesController` transmet la campagne aux pages ; `InquiriesController` valide, protège et persiste les demandes. Les modèles Lucid et migrations possèdent le schéma de stockage. Le formulaire n’accepte aucun montant envoyé par le navigateur.

## Offre

`app/services/campaign.ts` est la source des montants, de l’échéance et de l’état de campagne : 49 000 centimes, acompte et solde de 24 500 centimes chacun. La clôture est fixée au 24 décembre 2026 à 23:59:59, heure de Paris (`+01:00`). À expiration, le bandeau disparaît, la landing présente une offre terminée et le serveur refuse une nouvelle demande associée à cette campagne. Le contact général reste disponible.

## Demande

1. POST `/contact`, session signée et contrôle CSRF Shield.
2. Limiteur persistant SQLite : cinq tentatives par dix minutes, clé dérivée de l’IP par HMAC avec la clé applicative ; pas d’IP brute dans les tables applicatives. En test, le limiteur est en mémoire.
3. Validation Vine : espaces nettoyés, limites de longueur, e-mail normalisé, origine fermée à deux valeurs, vérification du champ piège et de l’échéance.
4. Enregistrement Lucid dans `inquiries`. Réponse JSON 201 ou redirection 303 avec message flash. Les erreurs de validation sont associées aux champs ; la page place le focus sur le premier champ invalide.

Les demandes sont consultables uniquement par la commande locale `inquiries:list`. Il n’existe ni espace d’administration, ni paiement, ni envoi de notification. Une future intégration mail devrait conserver l’enregistrement puis distribuer les notifications avec reprise sur erreur, pour éviter de perdre les demandes lors d’une panne de messagerie.

## Exploitation

SQLite simplifie le démarrage sur une instance. Conserver `tmp/` sur disque persistant, organiser sauvegarde et suppression des données selon la politique à définir. Pour plusieurs instances, migrer les connexions et migrations vers une base partagée et un limiteur adapté. `/sante` vérifie le processus HTTP, pas la disponibilité de la base ou d’un fournisseur mail.

Les images et polices sont locales, sans CDN de polices ni outil de suivi ajouté. Les concepts affichés sont fictifs et identifiés comme tels. La configuration CSP reste celle du starter (désactivée) ; une politique de production doit être préparée pour l’environnement de déploiement réel, notamment les scripts Inertia initiaux.

Références : [AdonisJS](https://docs.adonisjs.com/installation), [Inertia](https://docs.adonisjs.com/guides/frontend/inertia), [shadcn/ui](https://ui.shadcn.com/docs/installation/manual).
