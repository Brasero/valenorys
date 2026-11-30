import { BaseCommand, flags } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'
import Inquiry from '#models/inquiry'

export default class InquiriesList extends BaseCommand {
  static commandName = 'inquiries:list'
  static description = 'Consulter localement les dernières demandes de contact'
  static options: CommandOptions = { startApp: true }

  @flags.number({ description: 'Nombre de demandes, entre 1 et 100' })
  declare limit: number | undefined

  async run() {
    const limit = this.limit ?? 20
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      this.logger.error('La limite doit être un entier entre 1 et 100.')
      this.exitCode = 1
      return
    }
    const inquiries = await Inquiry.query().orderBy('id', 'desc').limit(limit)
    if (!inquiries.length) {
      this.logger.info('Aucune demande enregistrée.')
      return
    }
    for (const inquiry of inquiries) {
      this.logger.info(`#${inquiry.id} — ${inquiry.createdAt.toISO()} — ${inquiry.source}`)
      this.logger.info(`${inquiry.company} — ${inquiry.name} — ${inquiry.email}`)
      if (inquiry.phone) this.logger.info(inquiry.phone)
      if (inquiry.message) this.logger.info(inquiry.message)
    }
  }
}
