import vine, { SimpleMessagesProvider } from '@vinejs/vine'

export const inquiryValidator = vine.compile(
  vine.object({
    company: vine.string().trim().minLength(2).maxLength(120),
    name: vine.string().trim().minLength(2).maxLength(120),
    email: vine.string().trim().toLowerCase().email().maxLength(254),
    phone: vine.string().trim().maxLength(30).nullable().optional(),
    message: vine.string().trim().maxLength(2000).nullable().optional(),
    source: vine.enum(['home', 'christmas']),
    website: vine.string().trim().maxLength(200).nullable().optional(),
  })
)

inquiryValidator.messagesProvider = new SimpleMessagesProvider({
  'required': 'Renseignez ce champ.',
  'string': 'Saisissez du texte.',
  'minLength': 'Saisissez au moins {{ min }} caractères.',
  'maxLength': 'Ce champ ne peut pas dépasser {{ max }} caractères.',
  'email.email': 'Saisissez une adresse e-mail valide.',
  'source.enum': 'Choisissez une origine de demande valide.',
})
