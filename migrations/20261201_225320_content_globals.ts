import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "home_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "home_journey_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "home_questions_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_creations" varchar,
  	"header_contact" varchar,
  	"header_menu_pieces" varchar,
  	"header_menu_inspiration" varchar,
  	"header_menu_custom" varchar,
  	"header_menu_project" varchar,
  	"header_menu_tagline" varchar,
  	"hero_image_id" integer,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"hero_cta" varchar,
  	"hero_statement" varchar,
  	"gallery_title" varchar,
  	"inspiration_image_id" integer,
  	"inspiration_intro" varchar,
  	"inspiration_hint" varchar,
  	"inspiration_title" varchar,
  	"inspiration_text" varchar,
  	"inspiration_cta" varchar,
  	"inspiration_credit" varchar,
  	"journey_eyebrow" varchar,
  	"journey_title" varchar,
  	"journey_cta" varchar,
  	"founder_title" varchar,
  	"founder_link_url" varchar,
  	"founder_mobile_photo_id" integer,
  	"founder_mobile_subtitle" varchar,
  	"founder_mobile_text" varchar,
  	"founder_mobile_note" varchar,
  	"founder_mobile_link" varchar,
  	"founder_mobile_foot" varchar,
  	"founder_desktop_eyebrow" varchar,
  	"founder_desktop_first_image_id" integer,
  	"founder_desktop_first_caption" varchar,
  	"founder_desktop_second_image_id" integer,
  	"founder_desktop_second_caption" varchar,
  	"founder_desktop_subtitle" varchar,
  	"founder_desktop_text" varchar,
  	"founder_desktop_note" varchar,
  	"founder_desktop_link" varchar,
  	"contact_title" varchar,
  	"contact_description" varchar,
  	"contact_button" varchar,
  	"questions_title" varchar,
  	"footer_invitation" varchar,
  	"footer_description" varchar,
  	"footer_discover" varchar,
  	"footer_pieces" varchar,
  	"footer_custom" varchar,
  	"footer_project_title" varchar,
  	"footer_project" varchar,
  	"footer_questions" varchar,
  	"footer_social" varchar,
  	"footer_instagram" varchar,
  	"footer_contact_title" varchar,
  	"footer_contact" varchar,
  	"footer_image_id" integer,
  	"original_image_id" integer,
  	"original_caption" varchar,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_home_v_version_gallery_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_journey_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_questions_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_header_creations" varchar,
  	"version_header_contact" varchar,
  	"version_header_menu_pieces" varchar,
  	"version_header_menu_inspiration" varchar,
  	"version_header_menu_custom" varchar,
  	"version_header_menu_project" varchar,
  	"version_header_menu_tagline" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_description" varchar,
  	"version_hero_cta" varchar,
  	"version_hero_statement" varchar,
  	"version_gallery_title" varchar,
  	"version_inspiration_image_id" integer,
  	"version_inspiration_intro" varchar,
  	"version_inspiration_hint" varchar,
  	"version_inspiration_title" varchar,
  	"version_inspiration_text" varchar,
  	"version_inspiration_cta" varchar,
  	"version_inspiration_credit" varchar,
  	"version_journey_eyebrow" varchar,
  	"version_journey_title" varchar,
  	"version_journey_cta" varchar,
  	"version_founder_title" varchar,
  	"version_founder_link_url" varchar,
  	"version_founder_mobile_photo_id" integer,
  	"version_founder_mobile_subtitle" varchar,
  	"version_founder_mobile_text" varchar,
  	"version_founder_mobile_note" varchar,
  	"version_founder_mobile_link" varchar,
  	"version_founder_mobile_foot" varchar,
  	"version_founder_desktop_eyebrow" varchar,
  	"version_founder_desktop_first_image_id" integer,
  	"version_founder_desktop_first_caption" varchar,
  	"version_founder_desktop_second_image_id" integer,
  	"version_founder_desktop_second_caption" varchar,
  	"version_founder_desktop_subtitle" varchar,
  	"version_founder_desktop_text" varchar,
  	"version_founder_desktop_note" varchar,
  	"version_founder_desktop_link" varchar,
  	"version_contact_title" varchar,
  	"version_contact_description" varchar,
  	"version_contact_button" varchar,
  	"version_questions_title" varchar,
  	"version_footer_invitation" varchar,
  	"version_footer_description" varchar,
  	"version_footer_discover" varchar,
  	"version_footer_pieces" varchar,
  	"version_footer_custom" varchar,
  	"version_footer_project_title" varchar,
  	"version_footer_project" varchar,
  	"version_footer_questions" varchar,
  	"version_footer_social" varchar,
  	"version_footer_instagram" varchar,
  	"version_footer_contact_title" varchar,
  	"version_footer_contact" varchar,
  	"version_footer_image_id" integer,
  	"version_original_image_id" integer,
  	"version_original_caption" varchar,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brand" varchar NOT NULL,
  	"whatsapp_number" varchar,
  	"whatsapp_message" varchar,
  	"instagram_url" varchar NOT NULL,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"seo_share_title" varchar NOT NULL,
  	"seo_share_description" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "home_gallery_photos" ADD CONSTRAINT "home_gallery_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_gallery_photos" ADD CONSTRAINT "home_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_journey_steps" ADD CONSTRAINT "home_journey_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_journey_steps" ADD CONSTRAINT "home_journey_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_questions_items" ADD CONSTRAINT "home_questions_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_inspiration_image_id_media_id_fk" FOREIGN KEY ("inspiration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_founder_mobile_photo_id_media_id_fk" FOREIGN KEY ("founder_mobile_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_founder_desktop_first_image_id_media_id_fk" FOREIGN KEY ("founder_desktop_first_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_founder_desktop_second_image_id_media_id_fk" FOREIGN KEY ("founder_desktop_second_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_footer_image_id_media_id_fk" FOREIGN KEY ("footer_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_original_image_id_media_id_fk" FOREIGN KEY ("original_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_gallery_photos" ADD CONSTRAINT "_home_v_version_gallery_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_gallery_photos" ADD CONSTRAINT "_home_v_version_gallery_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_journey_steps" ADD CONSTRAINT "_home_v_version_journey_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_journey_steps" ADD CONSTRAINT "_home_v_version_journey_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_questions_items" ADD CONSTRAINT "_home_v_version_questions_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_inspiration_image_id_media_id_fk" FOREIGN KEY ("version_inspiration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_founder_mobile_photo_id_media_id_fk" FOREIGN KEY ("version_founder_mobile_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_founder_desktop_first_image_id_media_id_fk" FOREIGN KEY ("version_founder_desktop_first_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_founder_desktop_second_image_id_media_id_fk" FOREIGN KEY ("version_founder_desktop_second_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_footer_image_id_media_id_fk" FOREIGN KEY ("version_footer_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_original_image_id_media_id_fk" FOREIGN KEY ("version_original_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_gallery_photos_order_idx" ON "home_gallery_photos" USING btree ("_order");
  CREATE INDEX "home_gallery_photos_parent_id_idx" ON "home_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "home_gallery_photos_image_idx" ON "home_gallery_photos" USING btree ("image_id");
  CREATE INDEX "home_journey_steps_order_idx" ON "home_journey_steps" USING btree ("_order");
  CREATE INDEX "home_journey_steps_parent_id_idx" ON "home_journey_steps" USING btree ("_parent_id");
  CREATE INDEX "home_journey_steps_image_idx" ON "home_journey_steps" USING btree ("image_id");
  CREATE INDEX "home_questions_items_order_idx" ON "home_questions_items" USING btree ("_order");
  CREATE INDEX "home_questions_items_parent_id_idx" ON "home_questions_items" USING btree ("_parent_id");
  CREATE INDEX "home_hero_hero_image_idx" ON "home" USING btree ("hero_image_id");
  CREATE INDEX "home_inspiration_inspiration_image_idx" ON "home" USING btree ("inspiration_image_id");
  CREATE INDEX "home_founder_mobile_founder_mobile_photo_idx" ON "home" USING btree ("founder_mobile_photo_id");
  CREATE INDEX "home_founder_desktop_first_founder_desktop_first_image_idx" ON "home" USING btree ("founder_desktop_first_image_id");
  CREATE INDEX "home_founder_desktop_second_founder_desktop_second_image_idx" ON "home" USING btree ("founder_desktop_second_image_id");
  CREATE INDEX "home_footer_footer_image_idx" ON "home" USING btree ("footer_image_id");
  CREATE INDEX "home_original_original_image_idx" ON "home" USING btree ("original_image_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "_home_v_version_gallery_photos_order_idx" ON "_home_v_version_gallery_photos" USING btree ("_order");
  CREATE INDEX "_home_v_version_gallery_photos_parent_id_idx" ON "_home_v_version_gallery_photos" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_gallery_photos_image_idx" ON "_home_v_version_gallery_photos" USING btree ("image_id");
  CREATE INDEX "_home_v_version_journey_steps_order_idx" ON "_home_v_version_journey_steps" USING btree ("_order");
  CREATE INDEX "_home_v_version_journey_steps_parent_id_idx" ON "_home_v_version_journey_steps" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_journey_steps_image_idx" ON "_home_v_version_journey_steps" USING btree ("image_id");
  CREATE INDEX "_home_v_version_questions_items_order_idx" ON "_home_v_version_questions_items" USING btree ("_order");
  CREATE INDEX "_home_v_version_questions_items_parent_id_idx" ON "_home_v_version_questions_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_hero_version_hero_image_idx" ON "_home_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_home_v_version_inspiration_version_inspiration_image_idx" ON "_home_v" USING btree ("version_inspiration_image_id");
  CREATE INDEX "_home_v_version_founder_mobile_version_founder_mobile_ph_idx" ON "_home_v" USING btree ("version_founder_mobile_photo_id");
  CREATE INDEX "_home_v_version_founder_desktop_first_version_founder_de_idx" ON "_home_v" USING btree ("version_founder_desktop_first_image_id");
  CREATE INDEX "_home_v_version_founder_desktop_second_version_founder_d_idx" ON "_home_v" USING btree ("version_founder_desktop_second_image_id");
  CREATE INDEX "_home_v_version_footer_version_footer_image_idx" ON "_home_v" USING btree ("version_footer_image_id");
  CREATE INDEX "_home_v_version_original_version_original_image_idx" ON "_home_v" USING btree ("version_original_image_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  -- Ajoutée le 8 décembre 2026 (autosave) : la migration de contenu qui suit écrit via l'API,
  -- qui lit déjà cette colonne. Les bases existantes la reçoivent par 20261208_191432_creations_drafts.
  ALTER TABLE "_home_v" ADD COLUMN "autosave" boolean;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_gallery_photos" CASCADE;
  DROP TABLE "home_journey_steps" CASCADE;
  DROP TABLE "home_questions_items" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "_home_v_version_gallery_photos" CASCADE;
  DROP TABLE "_home_v_version_journey_steps" CASCADE;
  DROP TABLE "_home_v_version_questions_items" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_version_status";`)
}
