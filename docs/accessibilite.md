# Accessibilité : résultats et limites

Contrôles effectués le 30 novembre 2026. Ils portent sur cette version et ne constituent pas une déclaration de conformité complète WCAG 2.2 AA.

## Contrastes calculés

Ratios sRGB sur les couleurs opaques réellement déclarées dans `tokens.css` :

| Paire                                         |   Ratio |     Seuil pertinent |
| --------------------------------------------- | ------: | ------------------: |
| Graphite / fond papier                        | 14,79:1 | 4,5:1 texte courant |
| Texte secondaire / fond papier                |  6,57:1 |               4,5:1 |
| Terracotta d’action / fond papier, ou inverse |  6,32:1 |               4,5:1 |
| Terracotta d’action / crème                   |  5,55:1 |               4,5:1 |
| Limite des champs / fond papier               |  4,51:1 |       3:1 composant |
| Focus / fond papier                           |  6,32:1 |       3:1 composant |

La terracotta claire historique est réservée à la décoration. Les bordures de séparation légères ne délimitent pas les champs. Les textes des boutons utilisent le fond papier sur la terracotta corrigée. Le test unitaire vérifie aussi les couleurs d’erreur et de survol.

## Contrôles réalisés

- TypeScript, analyse statique et compilation navigateur + rendu serveur.
- Quatorze tests serveur : frontières temporelles de campagne, contrats de pages, normalisation et persistance, validation, CSRF, champ piège, limitation et absence d’accès public aux demandes.
- Quatre parcours Playwright Chromium : rendu initial côté serveur, absence d’erreur navigateur, absence de débordement horizontal à 320, 390, 768 et 1440 px, onglets au clavier, menu mobile avec Échap et retour du focus, formulaire avec erreurs puis confirmation.
- Analyse axe-core avec les règles disponibles étiquetées WCAG 2 A/AA, 2.1 A/AA et 2.2 AA : zéro violation détectée sur les quatre routes publiques à 390 et 1440 px, ainsi que les trois concepts de l’accueil.
- Revue visuelle des pages desktop et mobile. Polices et images locales chargées sans requête défaillante.

La navigation comporte un lien d’évitement, les contrôles ont des noms accessibles, les erreurs sont reliées aux champs, et les animations respectent `prefers-reduced-motion`. Les concepts sont identifiés comme fictifs ; leurs interfaces sont illustratives.

## Ce qui reste à établir

Un résultat axe sans violation ne couvre pas tous les critères. Une conformité complète doit encore être évaluée avec lecteurs d’écran, autres navigateurs et appareils, agrandissement du texte et zoom, espacement personnalisé, modes de contraste forcé, pertinence des libellés et ordre de lecture, ensemble des états et parcours, critères WCAG nécessitant un jugement humain et contenus définitifs. Le thème sombre n’est pas proposé.

Après toute évolution des tokens, composants ou contenus : relancer les contrôles et revoir les états concernés, notamment survol, focus, erreur, confirmation et interactions au clavier.
