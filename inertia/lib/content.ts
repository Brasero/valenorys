import { AppWindow, ShoppingBag, PanelsTopLeft, ShieldCheck } from 'lucide-react'

export const services = [
  {
    id: 'web',
    category: 'Sites internet',
    title: 'Une présence qui vous ressemble.',
    description:
      'Présentez votre activité, valorisez votre savoir-faire et facilitez les prises de contact.',
    icon: PanelsTopLeft,
  },
  {
    id: 'commerce',
    category: 'E-commerce & acquisition',
    title: 'De l’intérêt à la prochaine étape.',
    description: 'Accompagnez vos clients dans leur découverte de vos produits et services.',
    icon: ShoppingBag,
  },
  {
    id: 'app',
    category: 'Applications & automatisation',
    title: 'Moins de friction au quotidien.',
    description: 'Des outils pensés autour de vos usages pour simplifier vos processus.',
    icon: AppWindow,
  },
  {
    id: 'care',
    category: 'Maintenance & évolution',
    title: 'Une relation qui se poursuit.',
    description: 'Prenez soin de vos solutions et faites-les évoluer avec votre activité.',
    icon: ShieldCheck,
  },
] as const
export const inclusions = [
  'Site professionnel d’une page',
  'Design adapté au mobile',
  'Présentation de vos services',
  'Galerie de réalisations',
  'Formulaire de contact ou devis',
  'Référencement naturel de base',
  'Domaine et hébergement standard · 1 an',
  'Une série de corrections',
] as const
export const process = [
  {
    title: 'Comprendre votre cap.',
    description:
      'Nous échangeons sur votre activité, vos objectifs et ce qui vous freine aujourd’hui.',
  },
  {
    title: 'Créer la bonne solution.',
    description:
      'Nous concevons avec vous une direction adaptée à vos besoins et à votre identité.',
  },
  {
    title: 'Vous faire avancer.',
    description:
      'Votre projet prend vie après validation. Son évolution se prépare selon vos priorités.',
  },
] as const
export const christmasProcess = [
  {
    title: 'On échange.',
    description: 'Nous vérifions ensemble que l’offre correspond à votre besoin.',
  },
  {
    title: 'On personnalise.',
    description: 'Vous transmettez vos contenus. Nous créons le site à votre image.',
  },
  {
    title: 'Vous validez.',
    description: 'Nous convenons du calendrier et de la publication après votre validation.',
  },
] as const
export const homeQuestions = [
  {
    question: 'Quel budget prévoir pour mon projet ?',
    answer:
      'Le budget dépend de vos objectifs et du périmètre. Pour un besoin spécifique, nous préparons un devis adapté.',
  },
  {
    question: 'Un abonnement est-il obligatoire ?',
    answer:
      'La maintenance est proposée séparément. Les frais d’hébergement, de domaine et les éventuels services tiers sont précisés avant engagement.',
  },
  {
    question: 'Comment commence notre collaboration ?',
    answer:
      'Par un premier échange sans engagement pour comprendre votre activité, vos objectifs et les contraintes du projet.',
  },
] as const
export const christmasQuestions = [
  {
    question: 'Que comprend exactement le forfait ?',
    answer:
      'Un site professionnel d’une page, adapté au mobile, avec présentation de l’activité, galerie, formulaire de contact et référencement naturel de base. Domaine et hébergement standard inclus pendant un an, avec une série de corrections.',
  },
  {
    question: 'Y a-t-il un abonnement obligatoire ?',
    answer:
      'La maintenance est facultative. Les conditions et le tarif de renouvellement du domaine et de l’hébergement sont précisés dans le devis avant engagement.',
  },
  {
    question: 'Quand mon site sera-t-il en ligne ?',
    answer:
      'Le calendrier sera convenu ensemble selon les disponibilités et la réception de vos textes, images et informations. Aucune date de livraison n’est promise à ce stade.',
  },
  {
    question: 'Que se passe-t-il après ma demande ?',
    answer:
      'Nous échangeons sur votre activité et vérifions que l’offre convient à votre projet. La réservation est confirmée après signature du devis et versement de l’acompte.',
  },
] as const
