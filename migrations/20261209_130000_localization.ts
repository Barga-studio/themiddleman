import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Passage au site bilingue (fr par défaut, en) : chaque texte traduit quitte sa table pour
// « <table>_locales ». Le SQL ci-dessous est celui généré par `payload migrate:create` ; entre la
// création des tables et la suppression des colonnes, on recopie chaque valeur comme version
// française, pour ne rien perdre. Les textes anglais sont ajoutés par la migration suivante.

const UP_SQL = `
   CREATE TYPE "public"."_locales" AS ENUM('fr', 'en');
  CREATE TYPE "public"."enum__business_cards_v_published_locale" AS ENUM('fr', 'en');
  CREATE TYPE "public"."enum__home_v_published_locale" AS ENUM('fr', 'en');
  CREATE TYPE "public"."enum__creations_v_published_locale" AS ENUM('fr', 'en');
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "legal_pages_sections_locales" (
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "legal_pages_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "home_gallery_photos_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_journey_steps_locales" (
  	"title" varchar,
  	"text" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_questions_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_locales" (
  	"header_creations" varchar,
  	"header_contact" varchar,
  	"header_menu_pieces" varchar,
  	"header_menu_inspiration" varchar,
  	"header_menu_custom" varchar,
  	"header_menu_project" varchar,
  	"header_menu_tagline" varchar,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"hero_cta" varchar,
  	"hero_statement" varchar,
  	"gallery_title" varchar,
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
  	"founder_mobile_subtitle" varchar,
  	"founder_mobile_text" varchar,
  	"founder_mobile_note" varchar,
  	"founder_mobile_link" varchar,
  	"founder_mobile_foot" varchar,
  	"founder_desktop_eyebrow" varchar,
  	"founder_desktop_first_caption" varchar,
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
  	"original_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_home_v_version_gallery_photos_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_home_v_version_journey_steps_locales" (
  	"title" varchar,
  	"text" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_home_v_version_questions_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_home_v_locales" (
  	"version_header_creations" varchar,
  	"version_header_contact" varchar,
  	"version_header_menu_pieces" varchar,
  	"version_header_menu_inspiration" varchar,
  	"version_header_menu_custom" varchar,
  	"version_header_menu_project" varchar,
  	"version_header_menu_tagline" varchar,
  	"version_hero_title" varchar,
  	"version_hero_description" varchar,
  	"version_hero_cta" varchar,
  	"version_hero_statement" varchar,
  	"version_gallery_title" varchar,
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
  	"version_founder_mobile_subtitle" varchar,
  	"version_founder_mobile_text" varchar,
  	"version_founder_mobile_note" varchar,
  	"version_founder_mobile_link" varchar,
  	"version_founder_mobile_foot" varchar,
  	"version_founder_desktop_eyebrow" varchar,
  	"version_founder_desktop_first_caption" varchar,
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
  	"version_original_caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "creations_items_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "creations_locales" (
  	"button" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_creations_v_version_items_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_creations_v_locales" (
  	"version_button" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_locales" (
  	"whatsapp_message" varchar,
  	"seo_title" varchar NOT NULL,
  	"seo_description" varchar NOT NULL,
  	"seo_share_title" varchar NOT NULL,
  	"seo_share_description" varchar NOT NULL,
  	"ui_skip_intro" varchar NOT NULL,
  	"ui_contact" varchar NOT NULL,
  	"ui_home" varchar NOT NULL,
  	"ui_back_to_site" varchar NOT NULL,
  	"ui_legal_eyebrow" varchar NOT NULL,
  	"ui_provisional_notice" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "_business_cards_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_business_cards_v" ADD COLUMN "published_locale" "enum__business_cards_v_published_locale";
  ALTER TABLE "_home_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_home_v" ADD COLUMN "published_locale" "enum__home_v_published_locale";
  ALTER TABLE "_creations_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_creations_v" ADD COLUMN "published_locale" "enum__creations_v_published_locale";
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_sections_locales" ADD CONSTRAINT "legal_pages_sections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages_sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_pages_locales" ADD CONSTRAINT "legal_pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_gallery_photos_locales" ADD CONSTRAINT "home_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_journey_steps_locales" ADD CONSTRAINT "home_journey_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_journey_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_questions_items_locales" ADD CONSTRAINT "home_questions_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_questions_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_locales" ADD CONSTRAINT "home_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_gallery_photos_locales" ADD CONSTRAINT "_home_v_version_gallery_photos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_version_gallery_photos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_journey_steps_locales" ADD CONSTRAINT "_home_v_version_journey_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_version_journey_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_questions_items_locales" ADD CONSTRAINT "_home_v_version_questions_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_version_questions_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_locales" ADD CONSTRAINT "_home_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "creations_items_locales" ADD CONSTRAINT "creations_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."creations_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "creations_locales" ADD CONSTRAINT "creations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."creations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_creations_v_version_items_locales" ADD CONSTRAINT "_creations_v_version_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_creations_v_version_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_creations_v_locales" ADD CONSTRAINT "_creations_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_creations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "legal_pages_sections_locales_locale_parent_id_unique" ON "legal_pages_sections_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "legal_pages_locales_locale_parent_id_unique" ON "legal_pages_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "home_gallery_photos_locales_locale_parent_id_unique" ON "home_gallery_photos_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "home_journey_steps_locales_locale_parent_id_unique" ON "home_journey_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "home_questions_items_locales_locale_parent_id_unique" ON "home_questions_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "home_locales_locale_parent_id_unique" ON "home_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_home_v_version_gallery_photos_locales_locale_parent_id_uniq" ON "_home_v_version_gallery_photos_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_home_v_version_journey_steps_locales_locale_parent_id_uniqu" ON "_home_v_version_journey_steps_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_home_v_version_questions_items_locales_locale_parent_id_uni" ON "_home_v_version_questions_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_home_v_locales_locale_parent_id_unique" ON "_home_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "creations_items_locales_locale_parent_id_unique" ON "creations_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "creations_locales_locale_parent_id_unique" ON "creations_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_creations_v_version_items_locales_locale_parent_id_unique" ON "_creations_v_version_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_creations_v_locales_locale_parent_id_unique" ON "_creations_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_business_cards_v_snapshot_idx" ON "_business_cards_v" USING btree ("snapshot");
  CREATE INDEX "_business_cards_v_published_locale_idx" ON "_business_cards_v" USING btree ("published_locale");
  CREATE INDEX "_home_v_snapshot_idx" ON "_home_v" USING btree ("snapshot");
  CREATE INDEX "_home_v_published_locale_idx" ON "_home_v" USING btree ("published_locale");
  CREATE INDEX "_creations_v_snapshot_idx" ON "_creations_v" USING btree ("snapshot");
  CREATE INDEX "_creations_v_published_locale_idx" ON "_creations_v" USING btree ("published_locale");
  ALTER TABLE "media" DROP COLUMN "alt";
  ALTER TABLE "legal_pages_sections" DROP COLUMN "title";
  ALTER TABLE "legal_pages_sections" DROP COLUMN "text";
  ALTER TABLE "legal_pages" DROP COLUMN "title";
  ALTER TABLE "home_gallery_photos" DROP COLUMN "caption";
  ALTER TABLE "home_journey_steps" DROP COLUMN "title";
  ALTER TABLE "home_journey_steps" DROP COLUMN "text";
  ALTER TABLE "home_journey_steps" DROP COLUMN "caption";
  ALTER TABLE "home_questions_items" DROP COLUMN "question";
  ALTER TABLE "home_questions_items" DROP COLUMN "answer";
  ALTER TABLE "home" DROP COLUMN "header_creations";
  ALTER TABLE "home" DROP COLUMN "header_contact";
  ALTER TABLE "home" DROP COLUMN "header_menu_pieces";
  ALTER TABLE "home" DROP COLUMN "header_menu_inspiration";
  ALTER TABLE "home" DROP COLUMN "header_menu_custom";
  ALTER TABLE "home" DROP COLUMN "header_menu_project";
  ALTER TABLE "home" DROP COLUMN "header_menu_tagline";
  ALTER TABLE "home" DROP COLUMN "hero_title";
  ALTER TABLE "home" DROP COLUMN "hero_description";
  ALTER TABLE "home" DROP COLUMN "hero_cta";
  ALTER TABLE "home" DROP COLUMN "hero_statement";
  ALTER TABLE "home" DROP COLUMN "gallery_title";
  ALTER TABLE "home" DROP COLUMN "inspiration_intro";
  ALTER TABLE "home" DROP COLUMN "inspiration_hint";
  ALTER TABLE "home" DROP COLUMN "inspiration_title";
  ALTER TABLE "home" DROP COLUMN "inspiration_text";
  ALTER TABLE "home" DROP COLUMN "inspiration_cta";
  ALTER TABLE "home" DROP COLUMN "inspiration_credit";
  ALTER TABLE "home" DROP COLUMN "journey_eyebrow";
  ALTER TABLE "home" DROP COLUMN "journey_title";
  ALTER TABLE "home" DROP COLUMN "journey_cta";
  ALTER TABLE "home" DROP COLUMN "founder_title";
  ALTER TABLE "home" DROP COLUMN "founder_mobile_subtitle";
  ALTER TABLE "home" DROP COLUMN "founder_mobile_text";
  ALTER TABLE "home" DROP COLUMN "founder_mobile_note";
  ALTER TABLE "home" DROP COLUMN "founder_mobile_link";
  ALTER TABLE "home" DROP COLUMN "founder_mobile_foot";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_eyebrow";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_first_caption";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_second_caption";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_subtitle";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_text";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_note";
  ALTER TABLE "home" DROP COLUMN "founder_desktop_link";
  ALTER TABLE "home" DROP COLUMN "contact_title";
  ALTER TABLE "home" DROP COLUMN "contact_description";
  ALTER TABLE "home" DROP COLUMN "contact_button";
  ALTER TABLE "home" DROP COLUMN "questions_title";
  ALTER TABLE "home" DROP COLUMN "footer_invitation";
  ALTER TABLE "home" DROP COLUMN "footer_description";
  ALTER TABLE "home" DROP COLUMN "footer_discover";
  ALTER TABLE "home" DROP COLUMN "footer_pieces";
  ALTER TABLE "home" DROP COLUMN "footer_custom";
  ALTER TABLE "home" DROP COLUMN "footer_project_title";
  ALTER TABLE "home" DROP COLUMN "footer_project";
  ALTER TABLE "home" DROP COLUMN "footer_questions";
  ALTER TABLE "home" DROP COLUMN "footer_social";
  ALTER TABLE "home" DROP COLUMN "footer_instagram";
  ALTER TABLE "home" DROP COLUMN "footer_contact_title";
  ALTER TABLE "home" DROP COLUMN "footer_contact";
  ALTER TABLE "home" DROP COLUMN "original_caption";
  ALTER TABLE "_home_v_version_gallery_photos" DROP COLUMN "caption";
  ALTER TABLE "_home_v_version_journey_steps" DROP COLUMN "title";
  ALTER TABLE "_home_v_version_journey_steps" DROP COLUMN "text";
  ALTER TABLE "_home_v_version_journey_steps" DROP COLUMN "caption";
  ALTER TABLE "_home_v_version_questions_items" DROP COLUMN "question";
  ALTER TABLE "_home_v_version_questions_items" DROP COLUMN "answer";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_creations";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_contact";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_menu_pieces";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_menu_inspiration";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_menu_custom";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_menu_project";
  ALTER TABLE "_home_v" DROP COLUMN "version_header_menu_tagline";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_description";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_cta";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_statement";
  ALTER TABLE "_home_v" DROP COLUMN "version_gallery_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_inspiration_intro";
  ALTER TABLE "_home_v" DROP COLUMN "version_inspiration_hint";
  ALTER TABLE "_home_v" DROP COLUMN "version_inspiration_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_inspiration_text";
  ALTER TABLE "_home_v" DROP COLUMN "version_inspiration_cta";
  ALTER TABLE "_home_v" DROP COLUMN "version_inspiration_credit";
  ALTER TABLE "_home_v" DROP COLUMN "version_journey_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_journey_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_journey_cta";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_mobile_subtitle";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_mobile_text";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_mobile_note";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_mobile_link";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_mobile_foot";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_first_caption";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_second_caption";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_subtitle";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_text";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_note";
  ALTER TABLE "_home_v" DROP COLUMN "version_founder_desktop_link";
  ALTER TABLE "_home_v" DROP COLUMN "version_contact_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_contact_description";
  ALTER TABLE "_home_v" DROP COLUMN "version_contact_button";
  ALTER TABLE "_home_v" DROP COLUMN "version_questions_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_invitation";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_description";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_discover";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_pieces";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_custom";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_project_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_project";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_questions";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_social";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_instagram";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_contact_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_footer_contact";
  ALTER TABLE "_home_v" DROP COLUMN "version_original_caption";
  ALTER TABLE "creations_items" DROP COLUMN "name";
  ALTER TABLE "creations" DROP COLUMN "button";
  ALTER TABLE "_creations_v_version_items" DROP COLUMN "name";
  ALTER TABLE "_creations_v" DROP COLUMN "version_button";
  ALTER TABLE "site_settings" DROP COLUMN "whatsapp_message";
  ALTER TABLE "site_settings" DROP COLUMN "seo_title";
  ALTER TABLE "site_settings" DROP COLUMN "seo_description";
  ALTER TABLE "site_settings" DROP COLUMN "seo_share_title";
  ALTER TABLE "site_settings" DROP COLUMN "seo_share_description";`

const DOWN_SQL = `
   ALTER TABLE "media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_pages_sections_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_gallery_photos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_journey_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_questions_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_gallery_photos_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_journey_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_questions_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "creations_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "creations_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_creations_v_version_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_creations_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "legal_pages_sections_locales" CASCADE;
  DROP TABLE "legal_pages_locales" CASCADE;
  DROP TABLE "home_gallery_photos_locales" CASCADE;
  DROP TABLE "home_journey_steps_locales" CASCADE;
  DROP TABLE "home_questions_items_locales" CASCADE;
  DROP TABLE "home_locales" CASCADE;
  DROP TABLE "_home_v_version_gallery_photos_locales" CASCADE;
  DROP TABLE "_home_v_version_journey_steps_locales" CASCADE;
  DROP TABLE "_home_v_version_questions_items_locales" CASCADE;
  DROP TABLE "_home_v_locales" CASCADE;
  DROP TABLE "creations_items_locales" CASCADE;
  DROP TABLE "creations_locales" CASCADE;
  DROP TABLE "_creations_v_version_items_locales" CASCADE;
  DROP TABLE "_creations_v_locales" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP INDEX "_business_cards_v_snapshot_idx";
  DROP INDEX "_business_cards_v_published_locale_idx";
  DROP INDEX "_home_v_snapshot_idx";
  DROP INDEX "_home_v_published_locale_idx";
  DROP INDEX "_creations_v_snapshot_idx";
  DROP INDEX "_creations_v_published_locale_idx";
  ALTER TABLE "media" ADD COLUMN "alt" varchar NOT NULL;
  ALTER TABLE "legal_pages_sections" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "legal_pages_sections" ADD COLUMN "text" varchar NOT NULL;
  ALTER TABLE "legal_pages" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "home_gallery_photos" ADD COLUMN "caption" varchar;
  ALTER TABLE "home_journey_steps" ADD COLUMN "title" varchar;
  ALTER TABLE "home_journey_steps" ADD COLUMN "text" varchar;
  ALTER TABLE "home_journey_steps" ADD COLUMN "caption" varchar;
  ALTER TABLE "home_questions_items" ADD COLUMN "question" varchar;
  ALTER TABLE "home_questions_items" ADD COLUMN "answer" varchar;
  ALTER TABLE "home" ADD COLUMN "header_creations" varchar;
  ALTER TABLE "home" ADD COLUMN "header_contact" varchar;
  ALTER TABLE "home" ADD COLUMN "header_menu_pieces" varchar;
  ALTER TABLE "home" ADD COLUMN "header_menu_inspiration" varchar;
  ALTER TABLE "home" ADD COLUMN "header_menu_custom" varchar;
  ALTER TABLE "home" ADD COLUMN "header_menu_project" varchar;
  ALTER TABLE "home" ADD COLUMN "header_menu_tagline" varchar;
  ALTER TABLE "home" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "home" ADD COLUMN "hero_description" varchar;
  ALTER TABLE "home" ADD COLUMN "hero_cta" varchar;
  ALTER TABLE "home" ADD COLUMN "hero_statement" varchar;
  ALTER TABLE "home" ADD COLUMN "gallery_title" varchar;
  ALTER TABLE "home" ADD COLUMN "inspiration_intro" varchar;
  ALTER TABLE "home" ADD COLUMN "inspiration_hint" varchar;
  ALTER TABLE "home" ADD COLUMN "inspiration_title" varchar;
  ALTER TABLE "home" ADD COLUMN "inspiration_text" varchar;
  ALTER TABLE "home" ADD COLUMN "inspiration_cta" varchar;
  ALTER TABLE "home" ADD COLUMN "inspiration_credit" varchar;
  ALTER TABLE "home" ADD COLUMN "journey_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "journey_title" varchar;
  ALTER TABLE "home" ADD COLUMN "journey_cta" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_title" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_mobile_subtitle" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_mobile_text" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_mobile_note" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_mobile_link" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_mobile_foot" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_first_caption" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_second_caption" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_subtitle" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_text" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_note" varchar;
  ALTER TABLE "home" ADD COLUMN "founder_desktop_link" varchar;
  ALTER TABLE "home" ADD COLUMN "contact_title" varchar;
  ALTER TABLE "home" ADD COLUMN "contact_description" varchar;
  ALTER TABLE "home" ADD COLUMN "contact_button" varchar;
  ALTER TABLE "home" ADD COLUMN "questions_title" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_invitation" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_description" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_discover" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_pieces" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_custom" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_project_title" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_project" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_questions" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_social" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_instagram" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_contact_title" varchar;
  ALTER TABLE "home" ADD COLUMN "footer_contact" varchar;
  ALTER TABLE "home" ADD COLUMN "original_caption" varchar;
  ALTER TABLE "_home_v_version_gallery_photos" ADD COLUMN "caption" varchar;
  ALTER TABLE "_home_v_version_journey_steps" ADD COLUMN "title" varchar;
  ALTER TABLE "_home_v_version_journey_steps" ADD COLUMN "text" varchar;
  ALTER TABLE "_home_v_version_journey_steps" ADD COLUMN "caption" varchar;
  ALTER TABLE "_home_v_version_questions_items" ADD COLUMN "question" varchar;
  ALTER TABLE "_home_v_version_questions_items" ADD COLUMN "answer" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_creations" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_contact" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_menu_pieces" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_menu_inspiration" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_menu_custom" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_menu_project" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_header_menu_tagline" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_description" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_cta" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_statement" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_gallery_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_inspiration_intro" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_inspiration_hint" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_inspiration_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_inspiration_text" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_inspiration_cta" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_inspiration_credit" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_journey_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_journey_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_journey_cta" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_mobile_subtitle" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_mobile_text" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_mobile_note" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_mobile_link" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_mobile_foot" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_first_caption" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_second_caption" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_subtitle" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_text" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_note" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_founder_desktop_link" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_contact_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_contact_description" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_contact_button" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_questions_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_invitation" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_description" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_discover" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_pieces" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_custom" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_project_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_project" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_questions" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_social" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_instagram" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_contact_title" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_footer_contact" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_original_caption" varchar;
  ALTER TABLE "creations_items" ADD COLUMN "name" varchar;
  ALTER TABLE "creations" ADD COLUMN "button" varchar;
  ALTER TABLE "_creations_v_version_items" ADD COLUMN "name" varchar;
  ALTER TABLE "_creations_v" ADD COLUMN "version_button" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "whatsapp_message" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "seo_title" varchar NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "seo_description" varchar NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "seo_share_title" varchar NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "seo_share_description" varchar NOT NULL;
  ALTER TABLE "_business_cards_v" DROP COLUMN "snapshot";
  ALTER TABLE "_business_cards_v" DROP COLUMN "published_locale";
  ALTER TABLE "_home_v" DROP COLUMN "snapshot";
  ALTER TABLE "_home_v" DROP COLUMN "published_locale";
  ALTER TABLE "_creations_v" DROP COLUMN "snapshot";
  ALTER TABLE "_creations_v" DROP COLUMN "published_locale";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__business_cards_v_published_locale";
  DROP TYPE "public"."enum__home_v_published_locale";
  DROP TYPE "public"."enum__creations_v_published_locale";`

// Textes de l'interface, nouveaux et obligatoires : leur valeur française, reprise du code.
const UI_FR: Record<string, string> = {
  ui_skip_intro: 'Passer l’introduction',
  ui_contact: 'Contacter',
  ui_home: 'Accueil',
  ui_back_to_site: 'Retour au site ↗',
  ui_legal_eyebrow: 'Informations',
  ui_provisional_notice:
    'Contenu provisoire — cette page sera complétée avec les informations définitives avant la mise en ligne du site.',
}

const statements = (block: string) =>
  block.split(/;\s*\n/u).map((statement) => statement.trim().replace(/;$/u, '')).filter((statement) => statement !== '')

const quote = (value: string) => `'${value.replaceAll("'", "''")}'`

/** Colonnes déplacées, par table d'origine, lues dans les instructions générées. */
function movedColumns(block: string, pattern: RegExp): Map<string, string[]> {
  const tables = new Map<string, string[]>()
  for (const statement of statements(block)) {
    const match = pattern.exec(statement)
    if (match === null) continue
    const [, table, column] = match
    tables.set(table, [...(tables.get(table) ?? []), column])
  }
  return tables
}

export async function up({ db }: MigrateUpArgs): Promise<void> {
  const all = statements(UP_SQL)
  const drops = all.filter((statement) => / DROP COLUMN /u.test(statement))
  await db.execute(sql.raw(all.filter((statement) => !drops.includes(statement)).join(';\n')))
  const moved = movedColumns(UP_SQL, /^ALTER TABLE "([^"]+)" DROP COLUMN "([^"]+)"$/u)
  for (const [table, columns] of moved) {
    const extra = table === 'site_settings' ? Object.keys(UI_FR) : []
    const values = [...columns.map((column) => `"${column}"`), ...extra.map((column) => quote(UI_FR[column]))]
    await db.execute(sql.raw(`
      INSERT INTO "${table}_locales" (${[...columns, ...extra].map((column) => `"${column}"`).join(', ')}, "_locale", "_parent_id")
      SELECT ${values.join(', ')}, 'fr', "id" FROM "${table}"`))
  }
  await db.execute(sql.raw(drops.join(';\n')))
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  const all = statements(DOWN_SQL)
  const adds = all.filter((statement) => / ADD COLUMN /u.test(statement))
  // Colonnes recréées d'abord sans contrainte, remplies avec le texte français, puis contraintes.
  await db.execute(sql.raw(adds.map((statement) => statement.replace(/ NOT NULL$/u, '')).join(';\n')))
  const moved = movedColumns(DOWN_SQL, /^ALTER TABLE "([^"]+)" ADD COLUMN "([^"]+)"/u)
  for (const [table, columns] of moved) {
    await db.execute(sql.raw(`
      UPDATE "${table}" SET ${columns.map((column) => `"${column}" = l."${column}"`).join(', ')}
      FROM "${table}_locales" l WHERE l."_parent_id" = "${table}"."id" AND l."_locale" = 'fr'`))
  }
  const required = adds.filter((statement) => / NOT NULL$/u.test(statement))
  for (const statement of required) {
    const [, table, column] = /^ALTER TABLE "([^"]+)" ADD COLUMN "([^"]+)"/u.exec(statement) ?? []
    await db.execute(sql.raw(`ALTER TABLE "${table}" ALTER COLUMN "${column}" SET NOT NULL`))
  }
  await db.execute(sql.raw(all.filter((statement) => !adds.includes(statement)).join(';\n')))
}
