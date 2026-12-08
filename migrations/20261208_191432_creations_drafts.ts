import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_creations_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__creations_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "_creations_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_creations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_button" varchar,
  	"version_button_url" varchar,
  	"version__status" "enum__creations_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "creations_items" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "creations_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "creations" ALTER COLUMN "button" DROP NOT NULL;
  ALTER TABLE "creations" ALTER COLUMN "button_url" DROP NOT NULL;
  ALTER TABLE "_home_v" ADD COLUMN IF NOT EXISTS "autosave" boolean;
  ALTER TABLE "creations" ADD COLUMN "_status" "enum_creations_status" DEFAULT 'draft';
  ALTER TABLE "_creations_v_version_items" ADD CONSTRAINT "_creations_v_version_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_creations_v_version_items" ADD CONSTRAINT "_creations_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_creations_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_creations_v_version_items_order_idx" ON "_creations_v_version_items" USING btree ("_order");
  CREATE INDEX "_creations_v_version_items_parent_id_idx" ON "_creations_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_creations_v_version_items_image_idx" ON "_creations_v_version_items" USING btree ("image_id");
  CREATE INDEX "_creations_v_version_version__status_idx" ON "_creations_v" USING btree ("version__status");
  CREATE INDEX "_creations_v_created_at_idx" ON "_creations_v" USING btree ("created_at");
  CREATE INDEX "_creations_v_updated_at_idx" ON "_creations_v" USING btree ("updated_at");
  CREATE INDEX "_creations_v_latest_idx" ON "_creations_v" USING btree ("latest");
  CREATE INDEX "_creations_v_autosave_idx" ON "_creations_v" USING btree ("autosave");
  CREATE INDEX IF NOT EXISTS "_home_v_autosave_idx" ON "_home_v" USING btree ("autosave");
  CREATE INDEX "creations__status_idx" ON "creations" USING btree ("_status");
  -- La page en ligne reste publiée : seuls les changements suivants passent par un brouillon.
  UPDATE "creations" SET "_status" = 'published';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_creations_v_version_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_creations_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_creations_v_version_items" CASCADE;
  DROP TABLE "_creations_v" CASCADE;
  DROP INDEX "_home_v_autosave_idx";
  DROP INDEX "creations__status_idx";
  ALTER TABLE "creations_items" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "creations_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "creations" ALTER COLUMN "button" SET NOT NULL;
  ALTER TABLE "creations" ALTER COLUMN "button_url" SET NOT NULL;
  ALTER TABLE "_home_v" DROP COLUMN "autosave";
  ALTER TABLE "creations" DROP COLUMN "_status";
  DROP TYPE "public"."enum_creations_status";
  DROP TYPE "public"."enum__creations_v_version_status";`)
}
