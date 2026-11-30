import { BaseModel, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

export default class Inquiry extends BaseModel {
  @column({ isPrimary: true }) declare id: number
  @column() declare company: string
  @column() declare name: string
  @column() declare email: string
  @column() declare phone: string | null
  @column() declare message: string | null
  @column() declare source: 'home' | 'christmas'
  @column.dateTime({ autoCreate: true }) declare createdAt: DateTime
}
