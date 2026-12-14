import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

/** Stores verbatim Google Business Profile reviews synced nightly by the cron job. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS \`google_reviews\` (
      \`id\` integer PRIMARY KEY NOT NULL,
      \`google_review_id\` text NOT NULL,
      \`author\` text NOT NULL,
      \`author_photo\` text,
      \`author_profile_url\` text,
      \`rating\` numeric NOT NULL,
      \`text\` text NOT NULL,
      \`reviewed_at\` text NOT NULL,
      \`synced_at\` text,
      \`is_published\` integer DEFAULT true,
      \`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
      \`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
    );
  `)
  await db.run(sql`CREATE UNIQUE INDEX IF NOT EXISTS \`google_reviews_google_review_id_idx\` ON \`google_reviews\` (\`google_review_id\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`google_reviews_reviewed_at_idx\` ON \`google_reviews\` (\`reviewed_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`google_reviews_updated_at_idx\` ON \`google_reviews\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`google_reviews_created_at_idx\` ON \`google_reviews\` (\`created_at\`);`)

  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD COLUMN \`google_reviews_id\` integer REFERENCES \`google_reviews\`(\`id\`) ON UPDATE no action ON DELETE cascade;`)
  await db.run(sql`CREATE INDEX IF NOT EXISTS \`payload_locked_documents_rels_google_reviews_id_idx\` ON \`payload_locked_documents_rels\` (\`google_reviews_id\`);`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` DROP COLUMN \`google_reviews_id\`;`)
  await db.run(sql`DROP TABLE IF EXISTS \`google_reviews\`;`)
}
