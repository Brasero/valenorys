# Valenorys — direction du 1er décembre 2026

Refonte autorisée de l’accueil et de la landing Noël. Public : dirigeants d’entreprises et indépendants qui cherchent un partenaire pour un site ou un outil métier. Tâche : comprendre l’offre, explorer les possibilités puis déposer une demande réelle.

## Références inspectées

Captures à 1440 × 1000 pixels CSS, à l’état initial après chargement des fontes et attente des transitions :

- [Instrument](https://www.instrument.com/) : ampleur typographique et place donnée aux créations. Transférer la hiérarchie et le travail en grand format ; conserver une information directe pour les petites entreprises, sans vidéo plein écran ni identité du concurrent.
- [Metalab](https://www.metalab.com/) : composition décentrée et relation entre forme de marque et message. Transférer l’asymétrie ; garder le fond clair Valenorys, sans importer son fond sombre ou ses références clients.
- Accueil existant Valenorys : trop de compositions centrées successives et de cadres répétés ; hiérarchie peu variée. La base claire, le logo Alliance et les concepts restent utiles.

## Cible

Un studio web indépendant, clair, précis et créatif. Fond papier, typographie Manrope/Inter existante, terracotta d’action corrigée, graphite. Grille de 12 colonnes, en-tête plat à filet inférieur ; grand titre aligné à gauche, texte et action principale à droite ; signature conservée. Le logo Alliance sert de ponctuation graphique et non de nouveau logo.

Sous le titre, un explorateur d’interfaces sur une surface crème : trois onglets réellement utilisables. Projets fictifs identifiés comme tels. Les services deviennent des lignes numérotées ; une section de méthode graphite apporte une rupture maîtrisée. Pas de faux clients, de métriques inventées ni de nouvelles promesses commerciales.

Noël : composition en deux colonnes avec le prix 490 €, acompte 245 € et solde 245 € visibles, CTA vers le formulaire et aperçu de site. Conditions de renouvellement, clôture de campagne et mentions HT/TTC conservées. Pas de promesse de livraison avant Noël.

## Composants et états

Réutiliser AdonisJS/React TypeScript, shadcn, tokens, Tabs, Sheet, Accordion et formulaire réel. Corriger la destination de contact des pages sans formulaire. Garder les validations et confirmations serveur. Aucune nouvelle fonction métier ni publication publique.

Desktop 1440 px, tablette 768 px, mobile 390 et 320 px ; ordre de lecture titre → explication → action → concepts. Une seule colonne mobile, aucun visuel coupant les textes, pas de défilement horizontal. Cibles tactiles confortables, focus visible, menus fermables au clavier, mouvement réduit.

## Vérification

Comparer l’interface à la cible graphique retenue par l’agent (pas une validation utilisateur). Rendre après chargement des fontes et images. Inspecter accueil, Noël et design system ; menu, onglets, FAQ, erreurs et succès du formulaire. Vérifier contrastes, axe et régressions existantes. Conserver captures, empreintes des sources et reçu de vérification. La conformité complète WCAG reste à auditer.

## Adaptations par rapport à l’image de direction

L’image générée a été retenue comme cible de composition par l’agent le 1er décembre ; elle n’est pas une validation de l’utilisateur. Le vrai logo Alliance existant est conservé. Les interfaces internes gardent leur statut d’illustrations, sans ajouter les boutons et métriques fictives suggérés par l’image. L’application utilise les vrais composants et textes adaptatifs, avec des contrastes mesurés. Le texte de la signature reste en romain pour la lisibilité.

La landing applique la même grille et les mêmes primitives, avec une entrée plus directe sur le prix. Les captures des deux interfaces et le reçu d’empreintes sont fournis séparément avec la livraison.
