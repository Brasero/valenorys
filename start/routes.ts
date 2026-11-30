import router from '@adonisjs/core/services/router'
const PagesController = () => import('#controllers/pages_controller')
const InquiriesController = () => import('#controllers/inquiries_controller')

router.get('/', [PagesController, 'home']).as('home')
router.get('/noel', [PagesController, 'christmas']).as('christmas')
router.get('/design-system', [PagesController, 'designSystem']).as('design_system')
router.get('/confidentialite', [PagesController, 'privacy']).as('privacy')
router.post('/contact', [InquiriesController, 'store']).as('inquiries.store')
router.get('/sante', () => ({ status: 'ok' })).as('health')
