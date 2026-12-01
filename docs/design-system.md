# Design system Valenorys

La page `/design-system` affiche les composants réellement importés dans les pages. Elle est exclue de l’indexation, sans être une route privée.

## Trois niveaux de réutilisation

1. `inertia/css/tokens.css` définit les couleurs sémantiques et les variables Tailwind. `base.css` définit les polices, la typographie, les conteneurs et les règles communes.
2. `inertia/components/ui/` contient les sources shadcn/ui : Button, Card, Badge, Input, Label, Textarea, Tabs, Accordion, Sheet, Alert et Separator. Les comportements interactifs reposent sur Radix.
3. `components/brand/` fournit AllianceMark, Wordmark, AllianceUnderline, ActionLink, BrandTag, SectionHeading, SectionLabel et Accent. `components/marketing/` compose les sections partagées. Les pages assemblent ces éléments sans recopier leurs styles.

`marketing.css` traite la composition des pages et du catalogue ; `project-previews.css` traite les concepts fictifs. Les contenus communs sont dans `inertia/lib/content.ts`.

## Fondations

| Rôle                    | Valeur                 |
| ----------------------- | ---------------------- |
| Fond                    | `#FFFEFC`              |
| Texte                   | `#292723`              |
| Texte secondaire        | `#655B52`              |
| Action / accent textuel | `#98482C`              |
| Survol d’action         | Voir `--primary-hover` |
| Crème                   | `#F3EFE6`              |
| Surface légère          | `#F7F5F1`              |
| Limite des champs       | `#807469`              |
| Bordure décorative      | `#DED8D0`              |

Manrope pour les titres, Inter pour le texte. La taille des titres s’adapte à la largeur avec `clamp()`. Les compositions utilisent un conteneur partagé, des espacements cohérents et une bascule mobile des grilles. Les contrôles du site gardent une cible tactile confortable ; les prévisualisations sont illustratives.

Ne pas employer une bordure décorative pour délimiter un champ. Ne pas réintroduire la terracotta claire d’origine pour du petit texte. Les composants utilisent `primary`, `foreground`, `muted-foreground`, `input`, `ring` et `destructive` plutôt que des couleurs locales.

## Exemple

```tsx
import { ActionLink, BrandTag } from '~/components/brand/primitives'
import { Card, CardHeader, CardTitle, CardContent } from '~/components/ui/card'

;<Card>
  <CardHeader>
    <BrandTag>Application métier</BrandTag>
    <CardTitle>Un outil adapté à votre activité.</CardTitle>
  </CardHeader>
  <CardContent>
    <ActionLink href="/#contact">Parlons de votre projet</ActionLink>
  </CardContent>
</Card>
```

Pour ajouter une primitive : utiliser `npx shadcn@4.23.1 add NOM`, conserver les alias de `components.json`, puis revoir les contrastes et les états du nouveau composant. Les sources générées ont été adaptées : focus opaque, survol sémantique, contraste des onglets et libellé français de fermeture. Une régénération peut écraser ces ajustements : examiner le diff.

Le catalogue calcule ses ratios depuis les variables CSS effectives. Le test unitaire mesure indépendamment les mêmes couleurs pour éviter qu’un changement de token invalide silencieusement les paires utilisées.

## Composition éditoriale — décembre 2026

L’accueil emploie une grille asymétrique : titre à gauche, argument et action à droite ; la petite largeur conserve cet ordre dans une colonne. `SectionLabel` associe un index facultatif et un intitulé en police système à chasse fixe, sans remplacer un titre sémantique. Les sections partagées utilisent une hiérarchie alignée à gauche. Le conteneur atteint au maximum 84 rem.

Les services sont des lignes numérotées avec une seule destination de contact. Les surfaces encadrées sont réservées aux interfaces illustrées et aux contrôles. La méthode utilise un fond graphite, du texte papier et de l’argile claire : ne pas y utiliser la terracotta d’action pour les petits textes. Les composants shadcn, leurs comportements au clavier et les protections du formulaire restent communs aux deux pages.
