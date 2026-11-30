import { createHmac } from 'node:crypto'
import type { HttpContext } from '@adonisjs/core/http'
import limiter from '@adonisjs/limiter/services/main'
import { errors as limiterErrors } from '@adonisjs/limiter'
import env from '#start/env'
import Inquiry from '#models/inquiry'
import { inquiryValidator } from '#validators/inquiry'
import { isChristmasOfferOpen } from '#services/campaign'

export default class InquiriesController {
  async store(ctx: HttpContext) {
    const { request, response, session } = ctx
    const back = request.input('source') === 'christmas' ? '/noel#contact' : '/#contact'
    const reject = (status: number, message: string) => {
      if (request.accepts(['html', 'json']) === 'json') {
        return response.status(status).send({ errors: { form: message } })
      }
      session.flash('errors', { form: message })
      return response.redirect().status(303).toPath(back)
    }

    // Le limiteur conserve une empreinte ; aucune adresse IP brute n’est stockée.
    const key = createHmac('sha256', env.get('APP_KEY').release())
      .update(request.ip())
      .digest('hex')
    try {
      await limiter.use({ requests: 5, duration: '10 minutes' }).consume(`inquiries:${key}`)
    } catch (error) {
      if (!(error instanceof limiterErrors.E_TOO_MANY_REQUESTS)) throw error
      response.header('Retry-After', Math.ceil(error.response.availableIn))
      return reject(429, 'Trop de demandes rapprochées. Réessayez dans quelques minutes.')
    }

    const data = await request.validateUsing(inquiryValidator)
    if (data.website) return reject(422, 'La demande n’a pas pu être traitée. Réessayez.')
    if (data.source === 'christmas' && !isChristmasOfferOpen()) {
      return reject(422, 'L’offre de Noël est terminée. Contactez-nous pour un devis adapté.')
    }
    await Inquiry.create({
      company: data.company,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      message: data.message || null,
      source: data.source,
    })
    if (request.accepts(['html', 'json']) === 'json') {
      return response.created({ message: 'Votre demande a bien été enregistrée.' })
    }
    session.flash('success', 'Votre demande a bien été enregistrée.')
    return response.redirect().status(303).toPath(back)
  }
}
