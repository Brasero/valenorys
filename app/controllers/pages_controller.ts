import type { HttpContext } from '@adonisjs/core/http'
import { getCampaign } from '#services/campaign'

export default class PagesController {
  home({ inertia }: HttpContext) {
    return inertia.render('home', { campaign: getCampaign() })
  }
  christmas({ inertia }: HttpContext) {
    return inertia.render('christmas', { campaign: getCampaign() })
  }
  designSystem({ inertia }: HttpContext) {
    return inertia.render('design_system', {})
  }
  privacy({ inertia }: HttpContext) {
    return inertia.render('privacy', {})
  }
}
