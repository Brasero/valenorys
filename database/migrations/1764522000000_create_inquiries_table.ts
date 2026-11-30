import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'inquiries'
  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.string('company', 120).notNullable()
      table.string('name', 120).notNullable()
      table.string('email', 254).notNullable()
      table.string('phone', 30).nullable()
      table.text('message').nullable()
      table.string('source', 20).notNullable()
      table.timestamp('created_at').notNullable()
    })
  }
  async down() {
    this.schema.dropTable(this.tableName)
  }
}
