import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "creations_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "creations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "creations_items" ADD CONSTRAINT "creations_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "creations_items" ADD CONSTRAINT "creations_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."creations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "creations_items_order_idx" ON "creations_items" USING btree ("_order");
  CREATE INDEX "creations_items_parent_id_idx" ON "creations_items" USING btree ("_parent_id");
  CREATE INDEX "creations_items_image_idx" ON "creations_items" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "creations_items" CASCADE;
  DROP TABLE "creations" CASCADE;`)
}
