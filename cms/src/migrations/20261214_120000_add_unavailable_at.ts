import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

/** Tracks when a vehicle was marked Sold so the site can show a 7-day Unavailable window. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`vehicles\` ADD COLUMN \`unavailable_at\` text;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`vehicles\` DROP COLUMN \`unavailable_at\`;`)
}
