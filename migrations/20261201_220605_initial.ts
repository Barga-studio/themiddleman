import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('barga-admin', 'owner', 'editor', 'contributor', 'viewer');
  CREATE TYPE "public"."enum_seo_local_pages_status" AS ENUM('writing', 'review', 'scheduled', 'published', 'retired');
  CREATE TYPE "public"."enum_seo_local_pages_sync_google_index" AS ENUM('unknown', 'indexed', 'not-indexed');
  CREATE TYPE "public"."enum_seo_usage_provider" AS ENUM('ai', 'dataforseo');
  CREATE TYPE "public"."enum_seo_data_tasks_status" AS ENUM('pending', 'done', 'error');
  CREATE TYPE "public"."enum_seo_rank_snapshots_device" AS ENUM('desktop', 'mobile', 'maps');
  CREATE TYPE "public"."enum_social_posts_status" AS ENUM('draft', 'scheduled', 'partial', 'published', 'error');
  CREATE TYPE "public"."enum_social_posts_origin" AS ENUM('content', 'agent', 'manual');
  CREATE TYPE "public"."enum_business_cards_contacts_kind" AS ENUM('mobile', 'phone', 'email', 'website', 'whatsapp', 'linkedin', 'link');
  CREATE TYPE "public"."enum_business_cards_socials_network" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube', 'tiktok', 'pinterest', 'vimeo');
  CREATE TYPE "public"."enum_business_cards_blocks_block" AS ENUM('contacts', 'imageLink', 'consent', 'address', 'booking', 'reviews', 'about', 'socials');
  CREATE TYPE "public"."enum_business_cards_translations_locale" AS ENUM('fr', 'de', 'en', 'it', 'es', 'nl', 'pt', 'pl', 'ar', 'tr', 'zh');
  CREATE TYPE "public"."enum_business_cards_template" AS ENUM('classic', 'band', 'minimal');
  CREATE TYPE "public"."enum_business_cards_photo_shape" AS ENUM('round', 'rounded', 'hidden');
  CREATE TYPE "public"."enum_business_cards_indexing" AS ENUM('inherit', 'index', 'noindex');
  CREATE TYPE "public"."enum_business_cards_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__business_cards_v_version_contacts_kind" AS ENUM('mobile', 'phone', 'email', 'website', 'whatsapp', 'linkedin', 'link');
  CREATE TYPE "public"."enum__business_cards_v_version_socials_network" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube', 'tiktok', 'pinterest', 'vimeo');
  CREATE TYPE "public"."enum__business_cards_v_version_blocks_block" AS ENUM('contacts', 'imageLink', 'consent', 'address', 'booking', 'reviews', 'about', 'socials');
  CREATE TYPE "public"."enum__business_cards_v_version_translations_locale" AS ENUM('fr', 'de', 'en', 'it', 'es', 'nl', 'pt', 'pl', 'ar', 'tr', 'zh');
  CREATE TYPE "public"."enum__business_cards_v_version_template" AS ENUM('classic', 'band', 'minimal');
  CREATE TYPE "public"."enum__business_cards_v_version_photo_shape" AS ENUM('round', 'rounded', 'hidden');
  CREATE TYPE "public"."enum__business_cards_v_version_indexing" AS ENUM('inherit', 'index', 'noindex');
  CREATE TYPE "public"."enum__business_cards_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_business_card_consents_source" AS ENUM('qr', 'nfc', 'link');
  CREATE TYPE "public"."enum_business_card_stats_type" AS ENUM('view', 'save', 'wallet', 'click', 'consent', 'subscribe');
  CREATE TYPE "public"."enum_business_card_stats_source" AS ENUM('qr', 'nfc', 'link');
  CREATE TYPE "public"."enum_barga_agent_conversations_channel" AS ENUM('admin', 'telegram', 'task');
  CREATE TYPE "public"."enum_barga_agent_memories_scope" AS ENUM('user', 'company');
  CREATE TYPE "public"."enum_barga_agent_memories_status" AS ENUM('candidate', 'proposed', 'active', 'rejected');
  CREATE TYPE "public"."enum_barga_agent_memories_source" AS ENUM('conversation', 'draft', 'manual', 'review');
  CREATE TYPE "public"."enum_barga_agent_recipes_status" AS ENUM('proposed', 'active', 'archived');
  CREATE TYPE "public"."enum_barga_agent_feedback_decision" AS ENUM('approved', 'edited', 'discarded');
  CREATE TYPE "public"."enum_barga_agent_actions_channel" AS ENUM('admin', 'telegram', 'task');
  CREATE TYPE "public"."enum_barga_agent_actions_status" AS ENUM('ok', 'refused', 'error', 'budget');
  CREATE TYPE "public"."enum_barga_agent_links_platform" AS ENUM('telegram', 'whatsapp');
  CREATE TYPE "public"."enum_barga_agent_links_status" AS ENUM('pending', 'linked');
  CREATE TYPE "public"."enum_barga_agent_tasks_kind" AS ENUM('weekly-report', 'weekly-posts', 'monthly-seo', 'alerts', 'recipe');
  CREATE TYPE "public"."enum_barga_agent_tasks_frequency" AS ENUM('hourly', 'weekly', 'monthly');
  CREATE TYPE "public"."enum_barga_agent_brand_changes_status" AS ENUM('proposed', 'applied', 'rejected');
  CREATE TYPE "public"."enum_barga_agent_publish_requests_kind" AS ENUM('content', 'social-post', 'seo-page', 'recipe');
  CREATE TYPE "public"."enum_barga_agent_publish_requests_status" AS ENUM('pending', 'published', 'scheduled', 'cancelled', 'expired', 'failed', 'unpublished');
  CREATE TYPE "public"."enum_barga_agent_publish_requests_channel" AS ENUM('admin', 'telegram', 'task');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'barga-seo-write-page', 'barga-seo-publish-due', 'barga-seo-confirm-on-site', 'barga-seo-retry-site-confirmations', 'barga-seo-revalidate-paths', 'barga-seo-weekly-recap', 'barga-seo-refresh-communes', 'barga-seo-submit-sitemap', 'barga-seo-inspect-urls', 'barga-seo-sync-google', 'barga-seo-sync-bing', 'barga-seo-data-refresh', 'barga-seo-data-collect', 'barga-seo-audit-crawl', 'barga-social-send', 'barga-social-sync', 'barga-social-delete', 'barga-cards-purge', 'barga-cards-after-publish', 'barga-agent-tick', 'barga-agent-learn', 'barga-agent-purge');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'barga-seo-write-page', 'barga-seo-publish-due', 'barga-seo-confirm-on-site', 'barga-seo-retry-site-confirmations', 'barga-seo-revalidate-paths', 'barga-seo-weekly-recap', 'barga-seo-refresh-communes', 'barga-seo-submit-sitemap', 'barga-seo-inspect-urls', 'barga-seo-sync-google', 'barga-seo-sync-bing', 'barga-seo-data-refresh', 'barga-seo-data-collect', 'barga-seo-audit-crawl', 'barga-social-send', 'barga-social-sync', 'barga-social-delete', 'barga-cards-purge', 'barga-cards-after-publish', 'barga-agent-tick', 'barga-agent-learn', 'barga-agent-purge');
  CREATE TYPE "public"."enum_barga_platform_status_report_last_health" AS ENUM('ok', 'warning', 'error');
  CREATE TYPE "public"."enum_seo_settings_rhythm_mode" AS ENUM('rhythm', 'immediate');
  CREATE TYPE "public"."enum_seo_settings_ai_provider" AS ENUM('openrouter', 'anthropic', 'openai', 'google');
  CREATE TYPE "public"."enum_seo_settings_data_positions_every" AS ENUM('day', 'week', 'month');
  CREATE TYPE "public"."enum_business_cards_settings_languages" AS ENUM('fr', 'de', 'en', 'it', 'es', 'nl', 'pt', 'pl', 'ar', 'tr', 'zh');
  CREATE TYPE "public"."enum_business_cards_settings_template" AS ENUM('classic', 'band', 'minimal');
  CREATE TYPE "public"."enum_business_cards_settings_photo_shape" AS ENUM('round', 'rounded', 'hidden');
  CREATE TYPE "public"."enum_business_cards_settings_default_indexing" AS ENUM('index', 'noindex');
  CREATE TYPE "public"."enum_business_cards_settings_primary_language" AS ENUM('fr', 'de', 'en', 'it', 'es', 'nl', 'pt', 'pl', 'ar', 'tr', 'zh');
  CREATE TYPE "public"."enum_barga_brand_tone" AS ENUM('warm', 'expert', 'direct');
  CREATE TYPE "public"."enum_barga_brand_address" AS ENUM('vous', 'tu');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum_users_role",
  	"barga_auth_subject" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "seo_services_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "seo_services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"keyword" varchar NOT NULL,
  	"description" varchar,
  	"price" varchar,
  	"retired_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_communes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"insee_code" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"department_code" varchar,
  	"department_name" varchar,
  	"population" numeric,
  	"latitude" numeric,
  	"longitude" numeric,
  	"merged_into" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_communes_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "seo_local_pages_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_id" varchar NOT NULL,
  	"heading" varchar,
  	"body" varchar NOT NULL,
  	"edited_by_hand" boolean DEFAULT false
  );
  
  CREATE TABLE "seo_local_pages_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"edited_by_hand" boolean DEFAULT false
  );
  
  CREATE TABLE "seo_local_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"service_id" integer NOT NULL,
  	"commune_id" integer NOT NULL,
  	"status" "enum_seo_local_pages_status" DEFAULT 'writing' NOT NULL,
  	"path" varchar NOT NULL,
  	"h1" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"titles_edited_by_hand" boolean DEFAULT false,
  	"generation_batch" varchar,
  	"generation_template_id" varchar,
  	"generation_template_version" numeric,
  	"generation_seed" varchar,
  	"generation_fingerprint" varchar,
  	"generation_written_by" varchar,
  	"generation_attempts" numeric DEFAULT 0,
  	"generation_error" varchar,
  	"generation_paused_for_budget" boolean DEFAULT false,
  	"generation_notified_at" timestamp(3) with time zone,
  	"generation_launched_by_id" integer,
  	"quality" jsonb,
  	"quality_decision" varchar,
  	"review_approved_by_id" integer,
  	"review_approved_at" timestamp(3) with time zone,
  	"review_immediate" boolean DEFAULT false,
  	"scheduled_at" timestamp(3) with time zone,
  	"published_at" timestamp(3) with time zone,
  	"published" jsonb,
  	"published_version" numeric DEFAULT 0,
  	"pending_change" boolean DEFAULT false,
  	"sync_site_confirmed_at" timestamp(3) with time zone,
  	"sync_site_attempts" numeric DEFAULT 0,
  	"sync_bing_notified_at" timestamp(3) with time zone,
  	"sync_sitemap_submitted_at" timestamp(3) with time zone,
  	"sync_google_index" "enum_seo_local_pages_sync_google_index",
  	"sync_google_checked_at" timestamp(3) with time zone,
  	"metrics_google_clicks" numeric,
  	"metrics_google_clicks_previous" numeric,
  	"metrics_google_impressions" numeric,
  	"metrics_google_position" numeric,
  	"metrics_google_position_previous" numeric,
  	"metrics_google_queries" jsonb,
  	"metrics_google_updated_at" timestamp(3) with time zone,
  	"metrics_bing_clicks" numeric,
  	"metrics_bing_impressions" numeric,
  	"metrics_bing_position" numeric,
  	"metrics_bing_updated_at" timestamp(3) with time zone,
  	"retired_at" timestamp(3) with time zone,
  	"redirect_to" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_usage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"month" varchar NOT NULL,
  	"provider" "enum_seo_usage_provider" NOT NULL,
  	"purpose" varchar,
  	"model" varchar,
  	"input_tokens" numeric,
  	"output_tokens" numeric,
  	"cost_eur" numeric NOT NULL,
  	"page_id" integer,
  	"feature" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_keyword_cache" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"keyword" varchar NOT NULL,
  	"volume" numeric,
  	"competition" varchar,
  	"monthly" jsonb,
  	"fetched_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_data_cache" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"kind" varchar NOT NULL,
  	"data" jsonb,
  	"cost_usd" numeric,
  	"fetched_at" timestamp(3) with time zone NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_data_tasks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"kind" varchar NOT NULL,
  	"feature" varchar,
  	"task_id" varchar NOT NULL,
  	"status" "enum_seo_data_tasks_status" DEFAULT 'pending' NOT NULL,
  	"context" jsonb,
  	"cost_usd" numeric,
  	"posted_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone,
  	"attempts" numeric DEFAULT 0,
  	"error" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_tracked_keywords" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"keyword" varchar NOT NULL,
  	"commune_id" integer,
  	"volume" numeric,
  	"added_by_id" integer,
  	"last_posted_at" timestamp(3) with time zone,
  	"removed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "seo_rank_snapshots" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tracked_id" integer,
  	"keyword" varchar NOT NULL,
  	"commune_id" integer,
  	"device" "enum_seo_rank_snapshots_device" NOT NULL,
  	"position" numeric,
  	"url" varchar,
  	"top" jsonb,
  	"checked_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "social_posts_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL,
  	"alt" varchar,
  	"upload_collection" varchar,
  	"upload_id" varchar,
  	"postiz_id" varchar,
  	"postiz_path" varchar,
  	"postiz_source_url" varchar
  );
  
  CREATE TABLE "social_posts_targets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"integration_id" varchar NOT NULL,
  	"text" varchar,
  	"settings" jsonb,
  	"network" varchar,
  	"post_id" varchar,
  	"state" varchar,
  	"release_u_r_l" varchar,
  	"error" varchar
  );
  
  CREATE TABLE "social_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"link" varchar,
  	"status" "enum_social_posts_status" DEFAULT 'draft' NOT NULL,
  	"scheduled_at" timestamp(3) with time zone,
  	"origin" "enum_social_posts_origin" DEFAULT 'manual',
  	"last_error" varchar,
  	"source_deleted_at" timestamp(3) with time zone,
  	"postiz_date" timestamp(3) with time zone,
  	"sent_at" timestamp(3) with time zone,
  	"synced_at" timestamp(3) with time zone,
  	"barga_agent_original" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "business_cards_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_business_cards_contacts_kind" DEFAULT 'mobile',
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "business_cards_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" "enum_business_cards_socials_network",
  	"url" varchar
  );
  
  CREATE TABLE "business_cards_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block" "enum_business_cards_blocks_block",
  	"visible" boolean DEFAULT true
  );
  
  CREATE TABLE "business_cards_translations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"locale" "enum_business_cards_translations_locale",
  	"automatic" boolean,
  	"needs_review" boolean,
  	"source_hash" varchar,
  	"job_title" varchar,
  	"area" varchar,
  	"consent_title" varchar,
  	"consent_subtitle" varchar,
  	"booking_label" varchar,
  	"about" varchar
  );
  
  CREATE TABLE "business_cards" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar,
  	"first_name" varchar,
  	"last_name" varchar,
  	"job_title" varchar,
  	"area" varchar,
  	"photo_id" integer,
  	"company" varchar,
  	"image_link_image_id" integer,
  	"image_link_url" varchar,
  	"consent_banner_title" varchar DEFAULT 'Restons en contact',
  	"consent_banner_subtitle" varchar DEFAULT 'Laissez vos coordonnées en 30 secondes',
  	"address_name" varchar,
  	"address_street" varchar,
  	"address_postal_code" varchar,
  	"address_city" varchar,
  	"address_country" varchar DEFAULT 'France',
  	"address_maps_url" varchar,
  	"booking_label" varchar DEFAULT 'Prendre rendez-vous',
  	"booking_url" varchar,
  	"reviews_url" varchar,
  	"reviews_rating" numeric,
  	"reviews_count" numeric,
  	"about" varchar,
  	"follow_company" boolean DEFAULT true,
  	"accent" varchar DEFAULT '#d43d0c',
  	"text_color" varchar DEFAULT '#141a26',
  	"background" varchar DEFAULT '#ffffff',
  	"template" "enum_business_cards_template" DEFAULT 'classic',
  	"photo_shape" "enum_business_cards_photo_shape" DEFAULT 'round',
  	"background_image_id" integer,
  	"slug" varchar,
  	"indexing" "enum_business_cards_indexing" DEFAULT 'inherit',
  	"short_code" varchar,
  	"share_card_message" varchar,
  	"share_consent_message" varchar,
  	"holder_email" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_business_cards_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_business_cards_v_version_contacts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__business_cards_v_version_contacts_kind" DEFAULT 'mobile',
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_business_cards_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"network" "enum__business_cards_v_version_socials_network",
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_business_cards_v_version_blocks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"block" "enum__business_cards_v_version_blocks_block",
  	"visible" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_business_cards_v_version_translations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"locale" "enum__business_cards_v_version_translations_locale",
  	"automatic" boolean,
  	"needs_review" boolean,
  	"source_hash" varchar,
  	"job_title" varchar,
  	"area" varchar,
  	"consent_title" varchar,
  	"consent_subtitle" varchar,
  	"booking_label" varchar,
  	"about" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_business_cards_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_full_name" varchar,
  	"version_first_name" varchar,
  	"version_last_name" varchar,
  	"version_job_title" varchar,
  	"version_area" varchar,
  	"version_photo_id" integer,
  	"version_company" varchar,
  	"version_image_link_image_id" integer,
  	"version_image_link_url" varchar,
  	"version_consent_banner_title" varchar DEFAULT 'Restons en contact',
  	"version_consent_banner_subtitle" varchar DEFAULT 'Laissez vos coordonnées en 30 secondes',
  	"version_address_name" varchar,
  	"version_address_street" varchar,
  	"version_address_postal_code" varchar,
  	"version_address_city" varchar,
  	"version_address_country" varchar DEFAULT 'France',
  	"version_address_maps_url" varchar,
  	"version_booking_label" varchar DEFAULT 'Prendre rendez-vous',
  	"version_booking_url" varchar,
  	"version_reviews_url" varchar,
  	"version_reviews_rating" numeric,
  	"version_reviews_count" numeric,
  	"version_about" varchar,
  	"version_follow_company" boolean DEFAULT true,
  	"version_accent" varchar DEFAULT '#d43d0c',
  	"version_text_color" varchar DEFAULT '#141a26',
  	"version_background" varchar DEFAULT '#ffffff',
  	"version_template" "enum__business_cards_v_version_template" DEFAULT 'classic',
  	"version_photo_shape" "enum__business_cards_v_version_photo_shape" DEFAULT 'round',
  	"version_background_image_id" integer,
  	"version_slug" varchar,
  	"version_indexing" "enum__business_cards_v_version_indexing" DEFAULT 'inherit',
  	"version_short_code" varchar,
  	"version_share_card_message" varchar,
  	"version_share_consent_message" varchar,
  	"version_holder_email" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__business_cards_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "business_card_consents_purposes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"title" varchar,
  	"text" varchar,
  	"accepted" boolean
  );
  
  CREATE TABLE "business_card_consents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_id" integer,
  	"first_name" varchar,
  	"last_name" varchar,
  	"email" varchar,
  	"phone" varchar,
  	"notice" varchar,
  	"valid_until" timestamp(3) with time zone,
  	"withdrawn_at" timestamp(3) with time zone,
  	"keep_until" timestamp(3) with time zone,
  	"source" "enum_business_card_consents_source",
  	"locale" varchar,
  	"receipt" boolean,
  	"ip_prefix" varchar,
  	"token_hash" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "business_card_subscribers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_id" integer,
  	"email" varchar,
  	"token_hash" varchar,
  	"last_sent_hash" varchar,
  	"confirmed_at" timestamp(3) with time zone,
  	"source" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "business_card_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_id" integer,
  	"day" varchar,
  	"type" "enum_business_card_stats_type",
  	"source" "enum_business_card_stats_source",
  	"target" varchar,
  	"count" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "business_card_holder_access" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_id" integer,
  	"login_nonce_hash" varchar,
  	"session_version" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "business_card_wallet_devices" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"device_id" varchar NOT NULL,
  	"push_token" varchar NOT NULL,
  	"serial" varchar NOT NULL,
  	"card_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_conversations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"user_id" integer NOT NULL,
  	"channel" "enum_barga_agent_conversations_channel" NOT NULL,
  	"messages" jsonb,
  	"summary" varchar,
  	"search_text" varchar,
  	"last_message_at" timestamp(3) with time zone,
  	"reviewed_at" timestamp(3) with time zone,
  	"review_due_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_memories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"scope" "enum_barga_agent_memories_scope" NOT NULL,
  	"user_id" integer,
  	"text" varchar NOT NULL,
  	"status" "enum_barga_agent_memories_status" NOT NULL,
  	"source" "enum_barga_agent_memories_source",
  	"source_note" varchar,
  	"theme" varchar,
  	"evidence" numeric DEFAULT 1,
  	"decided_by_id" integer,
  	"decided_at" timestamp(3) with time zone,
  	"used_count" numeric DEFAULT 0,
  	"last_used_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_recipes_parameters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "barga_agent_recipes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"key" varchar NOT NULL,
  	"description" varchar,
  	"prompt" varchar NOT NULL,
  	"status" "enum_barga_agent_recipes_status" NOT NULL,
  	"version" numeric DEFAULT 1,
  	"history" jsonb,
  	"proposed_by_id" integer,
  	"decided_by_id" integer,
  	"used_count" numeric DEFAULT 0,
  	"last_used_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_recipes_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "barga_agent_feedback" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"user_id" integer,
  	"target_collection" varchar NOT NULL,
  	"target_id" varchar NOT NULL,
  	"kind" varchar NOT NULL,
  	"original" varchar,
  	"final" varchar,
  	"decision" "enum_barga_agent_feedback_decision" NOT NULL,
  	"reason" varchar,
  	"processed_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_actions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"user_id" integer,
  	"channel" "enum_barga_agent_actions_channel",
  	"request" varchar,
  	"outcome" varchar,
  	"status" "enum_barga_agent_actions_status",
  	"tools" jsonb,
  	"drafts" jsonb,
  	"model" varchar,
  	"cost_eur" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_links" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"user_id" integer NOT NULL,
  	"platform" "enum_barga_agent_links_platform" NOT NULL,
  	"status" "enum_barga_agent_links_status" NOT NULL,
  	"code_hash" varchar,
  	"code_expires_at" timestamp(3) with time zone,
  	"external_user_id" varchar,
  	"chat_id" varchar,
  	"username" varchar,
  	"linked_at" timestamp(3) with time zone,
  	"alerts" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_tasks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"kind" "enum_barga_agent_tasks_kind" NOT NULL,
  	"recipe_id" integer,
  	"owner_id" integer NOT NULL,
  	"frequency" "enum_barga_agent_tasks_frequency" NOT NULL,
  	"weekday" numeric,
  	"month_day" numeric,
  	"hour" numeric DEFAULT 8,
  	"active" boolean DEFAULT true,
  	"next_run_at" timestamp(3) with time zone,
  	"last_run_at" timestamp(3) with time zone,
  	"last_result" varchar,
  	"state" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_tasks_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "barga_agent_brand_changes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"summary" varchar NOT NULL,
  	"changes" jsonb NOT NULL,
  	"status" "enum_barga_agent_brand_changes_status" NOT NULL,
  	"previous" jsonb,
  	"proposed_by_id" integer,
  	"decided_by_id" integer,
  	"decided_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_agent_publish_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"kind" "enum_barga_agent_publish_requests_kind" NOT NULL,
  	"target_collection" varchar NOT NULL,
  	"target_id" varchar NOT NULL,
  	"preview" varchar,
  	"fingerprint" varchar NOT NULL,
  	"status" "enum_barga_agent_publish_requests_status" DEFAULT 'pending' NOT NULL,
  	"channel" "enum_barga_agent_publish_requests_channel",
  	"note" varchar,
  	"publish_at" timestamp(3) with time zone,
  	"job_id" varchar,
  	"requested_by_id" integer,
  	"decided_by_id" integer,
  	"decided_at" timestamp(3) with time zone,
  	"decided_via" varchar,
  	"result" varchar,
  	"expires_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"concurrency_key" varchar,
  	"meta" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"seo_services_id" integer,
  	"seo_communes_id" integer,
  	"seo_local_pages_id" integer,
  	"seo_usage_id" integer,
  	"seo_keyword_cache_id" integer,
  	"seo_data_cache_id" integer,
  	"seo_data_tasks_id" integer,
  	"seo_tracked_keywords_id" integer,
  	"seo_rank_snapshots_id" integer,
  	"social_posts_id" integer,
  	"business_cards_id" integer,
  	"business_card_consents_id" integer,
  	"business_card_subscribers_id" integer,
  	"business_card_stats_id" integer,
  	"business_card_holder_access_id" integer,
  	"business_card_wallet_devices_id" integer,
  	"barga_agent_conversations_id" integer,
  	"barga_agent_memories_id" integer,
  	"barga_agent_recipes_id" integer,
  	"barga_agent_feedback_id" integer,
  	"barga_agent_actions_id" integer,
  	"barga_agent_links_id" integer,
  	"barga_agent_tasks_id" integer,
  	"barga_agent_brand_changes_id" integer,
  	"barga_agent_publish_requests_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "barga_platform" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version" varchar,
  	"status_report_last_attempt_at" timestamp(3) with time zone,
  	"status_report_last_success_at" timestamp(3) with time zone,
  	"status_report_last_health" "enum_barga_platform_status_report_last_health",
  	"status_report_last_error" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "seo_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"company_commune_name" varchar,
  	"company_insee_code" varchar,
  	"company_latitude" numeric,
  	"company_longitude" numeric,
  	"rhythm_mode" "enum_seo_settings_rhythm_mode" DEFAULT 'rhythm',
  	"rhythm_pages_per_week" numeric DEFAULT 3,
  	"rhythm_paused" boolean DEFAULT false,
  	"rhythm_paused_at" timestamp(3) with time zone,
  	"notifications_weekly_recap" boolean DEFAULT true,
  	"ai_provider" "enum_seo_settings_ai_provider" DEFAULT 'openrouter',
  	"ai_model" varchar DEFAULT 'anthropic/claude-sonnet-5.5',
  	"ai_monthly_budget_eur" numeric DEFAULT 10,
  	"ai_input_usd_per_million_tokens" numeric,
  	"ai_output_usd_per_million_tokens" numeric,
  	"advanced_max_pages_per_week" numeric DEFAULT 3,
  	"advanced_publish_hour" numeric DEFAULT 8,
  	"advanced_suggestion_radius_km" numeric DEFAULT 30,
  	"advanced_data_for_seo_monthly_budget_eur" numeric DEFAULT 3,
  	"advanced_eur_per_usd" numeric DEFAULT 0.92,
  	"advanced_hard_minimum_words" numeric,
  	"advanced_hard_minimum_distinct_percent" numeric,
  	"data_paused" boolean DEFAULT false,
  	"data_positions_every" "enum_seo_settings_data_positions_every" DEFAULT 'week',
  	"data_max_tracked_keywords" numeric DEFAULT 30,
  	"data_audit_max_pages" numeric DEFAULT 200,
  	"data_domain" varchar,
  	"data_business_query" varchar,
  	"data_maps_keyword" varchar,
  	"data_ignored_domains" jsonb,
  	"system_google_synced_at" timestamp(3) with time zone,
  	"system_google_error" varchar,
  	"system_bing_synced_at" timestamp(3) with time zone,
  	"system_bing_error" varchar,
  	"system_sitemap_submitted_at" timestamp(3) with time zone,
  	"system_budget_alert_month" varchar,
  	"system_data_budget_alert_month" varchar,
  	"system_worker_seen_at" timestamp(3) with time zone,
  	"system_positions_posted_at" timestamp(3) with time zone,
  	"system_business_posted_at" timestamp(3) with time zone,
  	"system_competitors_at" timestamp(3) with time zone,
  	"system_audit_at" timestamp(3) with time zone,
  	"system_audit_requested_at" timestamp(3) with time zone,
  	"system_lighthouse_posted_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "barga_social_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"expert_mode" boolean DEFAULT true,
  	"connections" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "business_cards_settings_languages" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_business_cards_settings_languages",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "business_cards_settings_purposes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "business_cards_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"company_name" varchar,
  	"logo_id" integer,
  	"accent" varchar DEFAULT '#d43d0c',
  	"text_color" varchar DEFAULT '#141a26',
  	"background" varchar DEFAULT '#ffffff',
  	"background_image_id" integer,
  	"template" "enum_business_cards_settings_template" DEFAULT 'classic',
  	"photo_shape" "enum_business_cards_settings_photo_shape" DEFAULT 'round',
  	"path_prefix" varchar DEFAULT 'carte' NOT NULL,
  	"short_prefix" varchar DEFAULT 'c' NOT NULL,
  	"default_indexing" "enum_business_cards_settings_default_indexing" DEFAULT 'index',
  	"primary_language" "enum_business_cards_settings_primary_language" DEFAULT 'fr',
  	"auto_translate" boolean DEFAULT true,
  	"consent_validity_months" numeric DEFAULT 12,
  	"proof_retention_years" numeric DEFAULT 3,
  	"contact_email" varchar,
  	"notify_holder" boolean DEFAULT true,
  	"self_service" boolean DEFAULT true,
  	"lock_design" boolean DEFAULT true,
  	"stats_retention_months" numeric DEFAULT 13,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "barga_brand_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "barga_brand_zones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "barga_brand_examples" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "barga_brand" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"activity" varchar,
  	"tone" "enum_barga_brand_tone" DEFAULT 'warm',
  	"address" "enum_barga_brand_address" DEFAULT 'vous',
  	"avoid" varchar,
  	"signature" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "barga_agent_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"review_model" varchar DEFAULT 'anthropic/claude-haiku-5.5',
  	"fallback_model" varchar DEFAULT 'anthropic/claude-haiku-5.5',
  	"memory_token_cap" numeric DEFAULT 2000,
  	"lesson_evidence" numeric DEFAULT 2,
  	"conversation_retention_months" numeric DEFAULT 12,
  	"transcription_model" varchar DEFAULT 'gpt-4o-mini-transcribe',
  	"publish_from_chat" boolean DEFAULT true,
  	"telegram_webhook_at" timestamp(3) with time zone,
  	"worker_seen_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_services_highlights" ADD CONSTRAINT "seo_services_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_communes_texts" ADD CONSTRAINT "seo_communes_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."seo_communes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_local_pages_blocks" ADD CONSTRAINT "seo_local_pages_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_local_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_local_pages_faq" ADD CONSTRAINT "seo_local_pages_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."seo_local_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "seo_local_pages" ADD CONSTRAINT "seo_local_pages_service_id_seo_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."seo_services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_local_pages" ADD CONSTRAINT "seo_local_pages_commune_id_seo_communes_id_fk" FOREIGN KEY ("commune_id") REFERENCES "public"."seo_communes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_local_pages" ADD CONSTRAINT "seo_local_pages_generation_launched_by_id_users_id_fk" FOREIGN KEY ("generation_launched_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_local_pages" ADD CONSTRAINT "seo_local_pages_review_approved_by_id_users_id_fk" FOREIGN KEY ("review_approved_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_usage" ADD CONSTRAINT "seo_usage_page_id_seo_local_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."seo_local_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_tracked_keywords" ADD CONSTRAINT "seo_tracked_keywords_commune_id_seo_communes_id_fk" FOREIGN KEY ("commune_id") REFERENCES "public"."seo_communes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_tracked_keywords" ADD CONSTRAINT "seo_tracked_keywords_added_by_id_users_id_fk" FOREIGN KEY ("added_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_rank_snapshots" ADD CONSTRAINT "seo_rank_snapshots_tracked_id_seo_tracked_keywords_id_fk" FOREIGN KEY ("tracked_id") REFERENCES "public"."seo_tracked_keywords"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "seo_rank_snapshots" ADD CONSTRAINT "seo_rank_snapshots_commune_id_seo_communes_id_fk" FOREIGN KEY ("commune_id") REFERENCES "public"."seo_communes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "social_posts_media" ADD CONSTRAINT "social_posts_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "social_posts_targets" ADD CONSTRAINT "social_posts_targets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_contacts" ADD CONSTRAINT "business_cards_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."business_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_socials" ADD CONSTRAINT "business_cards_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."business_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_blocks" ADD CONSTRAINT "business_cards_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."business_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_translations" ADD CONSTRAINT "business_cards_translations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."business_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards" ADD CONSTRAINT "business_cards_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_cards" ADD CONSTRAINT "business_cards_image_link_image_id_media_id_fk" FOREIGN KEY ("image_link_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_cards" ADD CONSTRAINT "business_cards_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_business_cards_v_version_contacts" ADD CONSTRAINT "_business_cards_v_version_contacts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_business_cards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_business_cards_v_version_socials" ADD CONSTRAINT "_business_cards_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_business_cards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_business_cards_v_version_blocks" ADD CONSTRAINT "_business_cards_v_version_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_business_cards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_business_cards_v_version_translations" ADD CONSTRAINT "_business_cards_v_version_translations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_business_cards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_business_cards_v" ADD CONSTRAINT "_business_cards_v_parent_id_business_cards_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."business_cards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_business_cards_v" ADD CONSTRAINT "_business_cards_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_business_cards_v" ADD CONSTRAINT "_business_cards_v_version_image_link_image_id_media_id_fk" FOREIGN KEY ("version_image_link_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_business_cards_v" ADD CONSTRAINT "_business_cards_v_version_background_image_id_media_id_fk" FOREIGN KEY ("version_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_card_consents_purposes" ADD CONSTRAINT "business_card_consents_purposes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."business_card_consents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_card_consents" ADD CONSTRAINT "business_card_consents_card_id_business_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."business_cards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_card_subscribers" ADD CONSTRAINT "business_card_subscribers_card_id_business_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."business_cards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_card_stats" ADD CONSTRAINT "business_card_stats_card_id_business_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."business_cards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_card_holder_access" ADD CONSTRAINT "business_card_holder_access_card_id_business_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."business_cards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_card_wallet_devices" ADD CONSTRAINT "business_card_wallet_devices_card_id_business_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."business_cards"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_conversations" ADD CONSTRAINT "barga_agent_conversations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_memories" ADD CONSTRAINT "barga_agent_memories_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_memories" ADD CONSTRAINT "barga_agent_memories_decided_by_id_users_id_fk" FOREIGN KEY ("decided_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_recipes_parameters" ADD CONSTRAINT "barga_agent_recipes_parameters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."barga_agent_recipes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "barga_agent_recipes" ADD CONSTRAINT "barga_agent_recipes_proposed_by_id_users_id_fk" FOREIGN KEY ("proposed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_recipes" ADD CONSTRAINT "barga_agent_recipes_decided_by_id_users_id_fk" FOREIGN KEY ("decided_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_recipes_texts" ADD CONSTRAINT "barga_agent_recipes_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."barga_agent_recipes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "barga_agent_feedback" ADD CONSTRAINT "barga_agent_feedback_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_actions" ADD CONSTRAINT "barga_agent_actions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_links" ADD CONSTRAINT "barga_agent_links_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_tasks" ADD CONSTRAINT "barga_agent_tasks_recipe_id_barga_agent_recipes_id_fk" FOREIGN KEY ("recipe_id") REFERENCES "public"."barga_agent_recipes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_tasks" ADD CONSTRAINT "barga_agent_tasks_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_tasks_rels" ADD CONSTRAINT "barga_agent_tasks_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."barga_agent_tasks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "barga_agent_tasks_rels" ADD CONSTRAINT "barga_agent_tasks_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "barga_agent_brand_changes" ADD CONSTRAINT "barga_agent_brand_changes_proposed_by_id_users_id_fk" FOREIGN KEY ("proposed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_brand_changes" ADD CONSTRAINT "barga_agent_brand_changes_decided_by_id_users_id_fk" FOREIGN KEY ("decided_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_publish_requests" ADD CONSTRAINT "barga_agent_publish_requests_requested_by_id_users_id_fk" FOREIGN KEY ("requested_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_agent_publish_requests" ADD CONSTRAINT "barga_agent_publish_requests_decided_by_id_users_id_fk" FOREIGN KEY ("decided_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_services_fk" FOREIGN KEY ("seo_services_id") REFERENCES "public"."seo_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_communes_fk" FOREIGN KEY ("seo_communes_id") REFERENCES "public"."seo_communes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_local_pages_fk" FOREIGN KEY ("seo_local_pages_id") REFERENCES "public"."seo_local_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_usage_fk" FOREIGN KEY ("seo_usage_id") REFERENCES "public"."seo_usage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_keyword_cache_fk" FOREIGN KEY ("seo_keyword_cache_id") REFERENCES "public"."seo_keyword_cache"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_data_cache_fk" FOREIGN KEY ("seo_data_cache_id") REFERENCES "public"."seo_data_cache"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_data_tasks_fk" FOREIGN KEY ("seo_data_tasks_id") REFERENCES "public"."seo_data_tasks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_tracked_keywords_fk" FOREIGN KEY ("seo_tracked_keywords_id") REFERENCES "public"."seo_tracked_keywords"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_seo_rank_snapshots_fk" FOREIGN KEY ("seo_rank_snapshots_id") REFERENCES "public"."seo_rank_snapshots"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_social_posts_fk" FOREIGN KEY ("social_posts_id") REFERENCES "public"."social_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_cards_fk" FOREIGN KEY ("business_cards_id") REFERENCES "public"."business_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_card_consents_fk" FOREIGN KEY ("business_card_consents_id") REFERENCES "public"."business_card_consents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_card_subscribers_fk" FOREIGN KEY ("business_card_subscribers_id") REFERENCES "public"."business_card_subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_card_stats_fk" FOREIGN KEY ("business_card_stats_id") REFERENCES "public"."business_card_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_card_holder_access_fk" FOREIGN KEY ("business_card_holder_access_id") REFERENCES "public"."business_card_holder_access"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_business_card_wallet_device_fk" FOREIGN KEY ("business_card_wallet_devices_id") REFERENCES "public"."business_card_wallet_devices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_conversations_fk" FOREIGN KEY ("barga_agent_conversations_id") REFERENCES "public"."barga_agent_conversations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_memories_fk" FOREIGN KEY ("barga_agent_memories_id") REFERENCES "public"."barga_agent_memories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_recipes_fk" FOREIGN KEY ("barga_agent_recipes_id") REFERENCES "public"."barga_agent_recipes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_feedback_fk" FOREIGN KEY ("barga_agent_feedback_id") REFERENCES "public"."barga_agent_feedback"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_actions_fk" FOREIGN KEY ("barga_agent_actions_id") REFERENCES "public"."barga_agent_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_links_fk" FOREIGN KEY ("barga_agent_links_id") REFERENCES "public"."barga_agent_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_tasks_fk" FOREIGN KEY ("barga_agent_tasks_id") REFERENCES "public"."barga_agent_tasks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_brand_changes_fk" FOREIGN KEY ("barga_agent_brand_changes_id") REFERENCES "public"."barga_agent_brand_changes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_barga_agent_publish_request_fk" FOREIGN KEY ("barga_agent_publish_requests_id") REFERENCES "public"."barga_agent_publish_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_settings_languages" ADD CONSTRAINT "business_cards_settings_languages_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."business_cards_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_settings_purposes" ADD CONSTRAINT "business_cards_settings_purposes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."business_cards_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "business_cards_settings" ADD CONSTRAINT "business_cards_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "business_cards_settings" ADD CONSTRAINT "business_cards_settings_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "barga_brand_services" ADD CONSTRAINT "barga_brand_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."barga_brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "barga_brand_zones" ADD CONSTRAINT "barga_brand_zones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."barga_brand"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "barga_brand_examples" ADD CONSTRAINT "barga_brand_examples_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."barga_brand"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_role_idx" ON "users" USING btree ("role");
  CREATE UNIQUE INDEX "users_barga_auth_subject_idx" ON "users" USING btree ("barga_auth_subject");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "seo_services_highlights_order_idx" ON "seo_services_highlights" USING btree ("_order");
  CREATE INDEX "seo_services_highlights_parent_id_idx" ON "seo_services_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "seo_services_slug_idx" ON "seo_services" USING btree ("slug");
  CREATE INDEX "seo_services_updated_at_idx" ON "seo_services" USING btree ("updated_at");
  CREATE INDEX "seo_services_created_at_idx" ON "seo_services" USING btree ("created_at");
  CREATE UNIQUE INDEX "seo_communes_insee_code_idx" ON "seo_communes" USING btree ("insee_code");
  CREATE INDEX "seo_communes_slug_idx" ON "seo_communes" USING btree ("slug");
  CREATE INDEX "seo_communes_updated_at_idx" ON "seo_communes" USING btree ("updated_at");
  CREATE INDEX "seo_communes_created_at_idx" ON "seo_communes" USING btree ("created_at");
  CREATE INDEX "seo_communes_texts_order_parent" ON "seo_communes_texts" USING btree ("order","parent_id");
  CREATE INDEX "seo_local_pages_blocks_order_idx" ON "seo_local_pages_blocks" USING btree ("_order");
  CREATE INDEX "seo_local_pages_blocks_parent_id_idx" ON "seo_local_pages_blocks" USING btree ("_parent_id");
  CREATE INDEX "seo_local_pages_faq_order_idx" ON "seo_local_pages_faq" USING btree ("_order");
  CREATE INDEX "seo_local_pages_faq_parent_id_idx" ON "seo_local_pages_faq" USING btree ("_parent_id");
  CREATE INDEX "seo_local_pages_service_idx" ON "seo_local_pages" USING btree ("service_id");
  CREATE INDEX "seo_local_pages_commune_idx" ON "seo_local_pages" USING btree ("commune_id");
  CREATE INDEX "seo_local_pages_status_idx" ON "seo_local_pages" USING btree ("status");
  CREATE INDEX "seo_local_pages_path_idx" ON "seo_local_pages" USING btree ("path");
  CREATE INDEX "seo_local_pages_generation_generation_batch_idx" ON "seo_local_pages" USING btree ("generation_batch");
  CREATE INDEX "seo_local_pages_generation_generation_launched_by_idx" ON "seo_local_pages" USING btree ("generation_launched_by_id");
  CREATE INDEX "seo_local_pages_review_review_approved_by_idx" ON "seo_local_pages" USING btree ("review_approved_by_id");
  CREATE INDEX "seo_local_pages_scheduled_at_idx" ON "seo_local_pages" USING btree ("scheduled_at");
  CREATE INDEX "seo_local_pages_updated_at_idx" ON "seo_local_pages" USING btree ("updated_at");
  CREATE INDEX "seo_local_pages_created_at_idx" ON "seo_local_pages" USING btree ("created_at");
  CREATE INDEX "seo_usage_month_idx" ON "seo_usage" USING btree ("month");
  CREATE INDEX "seo_usage_page_idx" ON "seo_usage" USING btree ("page_id");
  CREATE INDEX "seo_usage_feature_idx" ON "seo_usage" USING btree ("feature");
  CREATE INDEX "seo_usage_updated_at_idx" ON "seo_usage" USING btree ("updated_at");
  CREATE INDEX "seo_usage_created_at_idx" ON "seo_usage" USING btree ("created_at");
  CREATE UNIQUE INDEX "seo_keyword_cache_keyword_idx" ON "seo_keyword_cache" USING btree ("keyword");
  CREATE INDEX "seo_keyword_cache_updated_at_idx" ON "seo_keyword_cache" USING btree ("updated_at");
  CREATE INDEX "seo_keyword_cache_created_at_idx" ON "seo_keyword_cache" USING btree ("created_at");
  CREATE UNIQUE INDEX "seo_data_cache_key_idx" ON "seo_data_cache" USING btree ("key");
  CREATE INDEX "seo_data_cache_kind_idx" ON "seo_data_cache" USING btree ("kind");
  CREATE INDEX "seo_data_cache_fetched_at_idx" ON "seo_data_cache" USING btree ("fetched_at");
  CREATE INDEX "seo_data_cache_updated_at_idx" ON "seo_data_cache" USING btree ("updated_at");
  CREATE INDEX "seo_data_cache_created_at_idx" ON "seo_data_cache" USING btree ("created_at");
  CREATE INDEX "seo_data_tasks_key_idx" ON "seo_data_tasks" USING btree ("key");
  CREATE INDEX "seo_data_tasks_status_idx" ON "seo_data_tasks" USING btree ("status");
  CREATE INDEX "seo_data_tasks_posted_at_idx" ON "seo_data_tasks" USING btree ("posted_at");
  CREATE INDEX "seo_data_tasks_updated_at_idx" ON "seo_data_tasks" USING btree ("updated_at");
  CREATE INDEX "seo_data_tasks_created_at_idx" ON "seo_data_tasks" USING btree ("created_at");
  CREATE INDEX "seo_tracked_keywords_keyword_idx" ON "seo_tracked_keywords" USING btree ("keyword");
  CREATE INDEX "seo_tracked_keywords_commune_idx" ON "seo_tracked_keywords" USING btree ("commune_id");
  CREATE INDEX "seo_tracked_keywords_added_by_idx" ON "seo_tracked_keywords" USING btree ("added_by_id");
  CREATE INDEX "seo_tracked_keywords_removed_at_idx" ON "seo_tracked_keywords" USING btree ("removed_at");
  CREATE INDEX "seo_tracked_keywords_updated_at_idx" ON "seo_tracked_keywords" USING btree ("updated_at");
  CREATE INDEX "seo_tracked_keywords_created_at_idx" ON "seo_tracked_keywords" USING btree ("created_at");
  CREATE INDEX "seo_rank_snapshots_tracked_idx" ON "seo_rank_snapshots" USING btree ("tracked_id");
  CREATE INDEX "seo_rank_snapshots_commune_idx" ON "seo_rank_snapshots" USING btree ("commune_id");
  CREATE INDEX "seo_rank_snapshots_checked_at_idx" ON "seo_rank_snapshots" USING btree ("checked_at");
  CREATE INDEX "seo_rank_snapshots_updated_at_idx" ON "seo_rank_snapshots" USING btree ("updated_at");
  CREATE INDEX "seo_rank_snapshots_created_at_idx" ON "seo_rank_snapshots" USING btree ("created_at");
  CREATE INDEX "social_posts_media_order_idx" ON "social_posts_media" USING btree ("_order");
  CREATE INDEX "social_posts_media_parent_id_idx" ON "social_posts_media" USING btree ("_parent_id");
  CREATE INDEX "social_posts_targets_order_idx" ON "social_posts_targets" USING btree ("_order");
  CREATE INDEX "social_posts_targets_parent_id_idx" ON "social_posts_targets" USING btree ("_parent_id");
  CREATE INDEX "social_posts_status_idx" ON "social_posts" USING btree ("status");
  CREATE INDEX "social_posts_scheduled_at_idx" ON "social_posts" USING btree ("scheduled_at");
  CREATE INDEX "social_posts_origin_idx" ON "social_posts" USING btree ("origin");
  CREATE INDEX "social_posts_updated_at_idx" ON "social_posts" USING btree ("updated_at");
  CREATE INDEX "social_posts_created_at_idx" ON "social_posts" USING btree ("created_at");
  CREATE INDEX "business_cards_contacts_order_idx" ON "business_cards_contacts" USING btree ("_order");
  CREATE INDEX "business_cards_contacts_parent_id_idx" ON "business_cards_contacts" USING btree ("_parent_id");
  CREATE INDEX "business_cards_socials_order_idx" ON "business_cards_socials" USING btree ("_order");
  CREATE INDEX "business_cards_socials_parent_id_idx" ON "business_cards_socials" USING btree ("_parent_id");
  CREATE INDEX "business_cards_blocks_order_idx" ON "business_cards_blocks" USING btree ("_order");
  CREATE INDEX "business_cards_blocks_parent_id_idx" ON "business_cards_blocks" USING btree ("_parent_id");
  CREATE INDEX "business_cards_translations_order_idx" ON "business_cards_translations" USING btree ("_order");
  CREATE INDEX "business_cards_translations_parent_id_idx" ON "business_cards_translations" USING btree ("_parent_id");
  CREATE INDEX "business_cards_photo_idx" ON "business_cards" USING btree ("photo_id");
  CREATE INDEX "business_cards_image_link_image_link_image_idx" ON "business_cards" USING btree ("image_link_image_id");
  CREATE INDEX "business_cards_background_image_idx" ON "business_cards" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "business_cards_slug_idx" ON "business_cards" USING btree ("slug");
  CREATE UNIQUE INDEX "business_cards_short_code_idx" ON "business_cards" USING btree ("short_code");
  CREATE INDEX "business_cards_updated_at_idx" ON "business_cards" USING btree ("updated_at");
  CREATE INDEX "business_cards_created_at_idx" ON "business_cards" USING btree ("created_at");
  CREATE INDEX "business_cards__status_idx" ON "business_cards" USING btree ("_status");
  CREATE INDEX "_business_cards_v_version_contacts_order_idx" ON "_business_cards_v_version_contacts" USING btree ("_order");
  CREATE INDEX "_business_cards_v_version_contacts_parent_id_idx" ON "_business_cards_v_version_contacts" USING btree ("_parent_id");
  CREATE INDEX "_business_cards_v_version_socials_order_idx" ON "_business_cards_v_version_socials" USING btree ("_order");
  CREATE INDEX "_business_cards_v_version_socials_parent_id_idx" ON "_business_cards_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_business_cards_v_version_blocks_order_idx" ON "_business_cards_v_version_blocks" USING btree ("_order");
  CREATE INDEX "_business_cards_v_version_blocks_parent_id_idx" ON "_business_cards_v_version_blocks" USING btree ("_parent_id");
  CREATE INDEX "_business_cards_v_version_translations_order_idx" ON "_business_cards_v_version_translations" USING btree ("_order");
  CREATE INDEX "_business_cards_v_version_translations_parent_id_idx" ON "_business_cards_v_version_translations" USING btree ("_parent_id");
  CREATE INDEX "_business_cards_v_parent_idx" ON "_business_cards_v" USING btree ("parent_id");
  CREATE INDEX "_business_cards_v_version_version_photo_idx" ON "_business_cards_v" USING btree ("version_photo_id");
  CREATE INDEX "_business_cards_v_version_image_link_version_image_link__idx" ON "_business_cards_v" USING btree ("version_image_link_image_id");
  CREATE INDEX "_business_cards_v_version_version_background_image_idx" ON "_business_cards_v" USING btree ("version_background_image_id");
  CREATE INDEX "_business_cards_v_version_version_slug_idx" ON "_business_cards_v" USING btree ("version_slug");
  CREATE INDEX "_business_cards_v_version_version_short_code_idx" ON "_business_cards_v" USING btree ("version_short_code");
  CREATE INDEX "_business_cards_v_version_version_updated_at_idx" ON "_business_cards_v" USING btree ("version_updated_at");
  CREATE INDEX "_business_cards_v_version_version_created_at_idx" ON "_business_cards_v" USING btree ("version_created_at");
  CREATE INDEX "_business_cards_v_version_version__status_idx" ON "_business_cards_v" USING btree ("version__status");
  CREATE INDEX "_business_cards_v_created_at_idx" ON "_business_cards_v" USING btree ("created_at");
  CREATE INDEX "_business_cards_v_updated_at_idx" ON "_business_cards_v" USING btree ("updated_at");
  CREATE INDEX "_business_cards_v_latest_idx" ON "_business_cards_v" USING btree ("latest");
  CREATE INDEX "business_card_consents_purposes_order_idx" ON "business_card_consents_purposes" USING btree ("_order");
  CREATE INDEX "business_card_consents_purposes_parent_id_idx" ON "business_card_consents_purposes" USING btree ("_parent_id");
  CREATE INDEX "business_card_consents_card_idx" ON "business_card_consents" USING btree ("card_id");
  CREATE INDEX "business_card_consents_email_idx" ON "business_card_consents" USING btree ("email");
  CREATE INDEX "business_card_consents_valid_until_idx" ON "business_card_consents" USING btree ("valid_until");
  CREATE INDEX "business_card_consents_keep_until_idx" ON "business_card_consents" USING btree ("keep_until");
  CREATE INDEX "business_card_consents_token_hash_idx" ON "business_card_consents" USING btree ("token_hash");
  CREATE INDEX "business_card_consents_updated_at_idx" ON "business_card_consents" USING btree ("updated_at");
  CREATE INDEX "business_card_consents_created_at_idx" ON "business_card_consents" USING btree ("created_at");
  CREATE INDEX "business_card_subscribers_card_idx" ON "business_card_subscribers" USING btree ("card_id");
  CREATE INDEX "business_card_subscribers_email_idx" ON "business_card_subscribers" USING btree ("email");
  CREATE INDEX "business_card_subscribers_token_hash_idx" ON "business_card_subscribers" USING btree ("token_hash");
  CREATE INDEX "business_card_subscribers_confirmed_at_idx" ON "business_card_subscribers" USING btree ("confirmed_at");
  CREATE INDEX "business_card_subscribers_updated_at_idx" ON "business_card_subscribers" USING btree ("updated_at");
  CREATE INDEX "business_card_subscribers_created_at_idx" ON "business_card_subscribers" USING btree ("created_at");
  CREATE INDEX "business_card_stats_card_idx" ON "business_card_stats" USING btree ("card_id");
  CREATE INDEX "business_card_stats_day_idx" ON "business_card_stats" USING btree ("day");
  CREATE INDEX "business_card_stats_updated_at_idx" ON "business_card_stats" USING btree ("updated_at");
  CREATE INDEX "business_card_stats_created_at_idx" ON "business_card_stats" USING btree ("created_at");
  CREATE UNIQUE INDEX "business_card_holder_access_card_idx" ON "business_card_holder_access" USING btree ("card_id");
  CREATE INDEX "business_card_holder_access_updated_at_idx" ON "business_card_holder_access" USING btree ("updated_at");
  CREATE INDEX "business_card_holder_access_created_at_idx" ON "business_card_holder_access" USING btree ("created_at");
  CREATE INDEX "business_card_wallet_devices_device_id_idx" ON "business_card_wallet_devices" USING btree ("device_id");
  CREATE INDEX "business_card_wallet_devices_serial_idx" ON "business_card_wallet_devices" USING btree ("serial");
  CREATE INDEX "business_card_wallet_devices_card_idx" ON "business_card_wallet_devices" USING btree ("card_id");
  CREATE INDEX "business_card_wallet_devices_updated_at_idx" ON "business_card_wallet_devices" USING btree ("updated_at");
  CREATE INDEX "business_card_wallet_devices_created_at_idx" ON "business_card_wallet_devices" USING btree ("created_at");
  CREATE INDEX "barga_agent_conversations_user_idx" ON "barga_agent_conversations" USING btree ("user_id");
  CREATE INDEX "barga_agent_conversations_channel_idx" ON "barga_agent_conversations" USING btree ("channel");
  CREATE INDEX "barga_agent_conversations_last_message_at_idx" ON "barga_agent_conversations" USING btree ("last_message_at");
  CREATE INDEX "barga_agent_conversations_reviewed_at_idx" ON "barga_agent_conversations" USING btree ("reviewed_at");
  CREATE INDEX "barga_agent_conversations_review_due_at_idx" ON "barga_agent_conversations" USING btree ("review_due_at");
  CREATE INDEX "barga_agent_conversations_updated_at_idx" ON "barga_agent_conversations" USING btree ("updated_at");
  CREATE INDEX "barga_agent_conversations_created_at_idx" ON "barga_agent_conversations" USING btree ("created_at");
  CREATE INDEX "barga_agent_memories_scope_idx" ON "barga_agent_memories" USING btree ("scope");
  CREATE INDEX "barga_agent_memories_user_idx" ON "barga_agent_memories" USING btree ("user_id");
  CREATE INDEX "barga_agent_memories_status_idx" ON "barga_agent_memories" USING btree ("status");
  CREATE INDEX "barga_agent_memories_theme_idx" ON "barga_agent_memories" USING btree ("theme");
  CREATE INDEX "barga_agent_memories_decided_by_idx" ON "barga_agent_memories" USING btree ("decided_by_id");
  CREATE INDEX "barga_agent_memories_updated_at_idx" ON "barga_agent_memories" USING btree ("updated_at");
  CREATE INDEX "barga_agent_memories_created_at_idx" ON "barga_agent_memories" USING btree ("created_at");
  CREATE INDEX "barga_agent_recipes_parameters_order_idx" ON "barga_agent_recipes_parameters" USING btree ("_order");
  CREATE INDEX "barga_agent_recipes_parameters_parent_id_idx" ON "barga_agent_recipes_parameters" USING btree ("_parent_id");
  CREATE INDEX "barga_agent_recipes_key_idx" ON "barga_agent_recipes" USING btree ("key");
  CREATE INDEX "barga_agent_recipes_status_idx" ON "barga_agent_recipes" USING btree ("status");
  CREATE INDEX "barga_agent_recipes_proposed_by_idx" ON "barga_agent_recipes" USING btree ("proposed_by_id");
  CREATE INDEX "barga_agent_recipes_decided_by_idx" ON "barga_agent_recipes" USING btree ("decided_by_id");
  CREATE INDEX "barga_agent_recipes_updated_at_idx" ON "barga_agent_recipes" USING btree ("updated_at");
  CREATE INDEX "barga_agent_recipes_created_at_idx" ON "barga_agent_recipes" USING btree ("created_at");
  CREATE INDEX "barga_agent_recipes_texts_order_parent" ON "barga_agent_recipes_texts" USING btree ("order","parent_id");
  CREATE INDEX "barga_agent_feedback_user_idx" ON "barga_agent_feedback" USING btree ("user_id");
  CREATE INDEX "barga_agent_feedback_target_id_idx" ON "barga_agent_feedback" USING btree ("target_id");
  CREATE INDEX "barga_agent_feedback_processed_at_idx" ON "barga_agent_feedback" USING btree ("processed_at");
  CREATE INDEX "barga_agent_feedback_updated_at_idx" ON "barga_agent_feedback" USING btree ("updated_at");
  CREATE INDEX "barga_agent_feedback_created_at_idx" ON "barga_agent_feedback" USING btree ("created_at");
  CREATE INDEX "barga_agent_actions_user_idx" ON "barga_agent_actions" USING btree ("user_id");
  CREATE INDEX "barga_agent_actions_channel_idx" ON "barga_agent_actions" USING btree ("channel");
  CREATE INDEX "barga_agent_actions_status_idx" ON "barga_agent_actions" USING btree ("status");
  CREATE INDEX "barga_agent_actions_updated_at_idx" ON "barga_agent_actions" USING btree ("updated_at");
  CREATE INDEX "barga_agent_actions_created_at_idx" ON "barga_agent_actions" USING btree ("created_at");
  CREATE INDEX "barga_agent_links_user_idx" ON "barga_agent_links" USING btree ("user_id");
  CREATE INDEX "barga_agent_links_status_idx" ON "barga_agent_links" USING btree ("status");
  CREATE INDEX "barga_agent_links_code_hash_idx" ON "barga_agent_links" USING btree ("code_hash");
  CREATE INDEX "barga_agent_links_external_user_id_idx" ON "barga_agent_links" USING btree ("external_user_id");
  CREATE INDEX "barga_agent_links_updated_at_idx" ON "barga_agent_links" USING btree ("updated_at");
  CREATE INDEX "barga_agent_links_created_at_idx" ON "barga_agent_links" USING btree ("created_at");
  CREATE INDEX "barga_agent_tasks_recipe_idx" ON "barga_agent_tasks" USING btree ("recipe_id");
  CREATE INDEX "barga_agent_tasks_owner_idx" ON "barga_agent_tasks" USING btree ("owner_id");
  CREATE INDEX "barga_agent_tasks_active_idx" ON "barga_agent_tasks" USING btree ("active");
  CREATE INDEX "barga_agent_tasks_next_run_at_idx" ON "barga_agent_tasks" USING btree ("next_run_at");
  CREATE INDEX "barga_agent_tasks_updated_at_idx" ON "barga_agent_tasks" USING btree ("updated_at");
  CREATE INDEX "barga_agent_tasks_created_at_idx" ON "barga_agent_tasks" USING btree ("created_at");
  CREATE INDEX "barga_agent_tasks_rels_order_idx" ON "barga_agent_tasks_rels" USING btree ("order");
  CREATE INDEX "barga_agent_tasks_rels_parent_idx" ON "barga_agent_tasks_rels" USING btree ("parent_id");
  CREATE INDEX "barga_agent_tasks_rels_path_idx" ON "barga_agent_tasks_rels" USING btree ("path");
  CREATE INDEX "barga_agent_tasks_rels_users_id_idx" ON "barga_agent_tasks_rels" USING btree ("users_id");
  CREATE INDEX "barga_agent_brand_changes_status_idx" ON "barga_agent_brand_changes" USING btree ("status");
  CREATE INDEX "barga_agent_brand_changes_proposed_by_idx" ON "barga_agent_brand_changes" USING btree ("proposed_by_id");
  CREATE INDEX "barga_agent_brand_changes_decided_by_idx" ON "barga_agent_brand_changes" USING btree ("decided_by_id");
  CREATE INDEX "barga_agent_brand_changes_updated_at_idx" ON "barga_agent_brand_changes" USING btree ("updated_at");
  CREATE INDEX "barga_agent_brand_changes_created_at_idx" ON "barga_agent_brand_changes" USING btree ("created_at");
  CREATE INDEX "barga_agent_publish_requests_kind_idx" ON "barga_agent_publish_requests" USING btree ("kind");
  CREATE INDEX "barga_agent_publish_requests_target_id_idx" ON "barga_agent_publish_requests" USING btree ("target_id");
  CREATE INDEX "barga_agent_publish_requests_status_idx" ON "barga_agent_publish_requests" USING btree ("status");
  CREATE INDEX "barga_agent_publish_requests_requested_by_idx" ON "barga_agent_publish_requests" USING btree ("requested_by_id");
  CREATE INDEX "barga_agent_publish_requests_decided_by_idx" ON "barga_agent_publish_requests" USING btree ("decided_by_id");
  CREATE INDEX "barga_agent_publish_requests_expires_at_idx" ON "barga_agent_publish_requests" USING btree ("expires_at");
  CREATE INDEX "barga_agent_publish_requests_updated_at_idx" ON "barga_agent_publish_requests" USING btree ("updated_at");
  CREATE INDEX "barga_agent_publish_requests_created_at_idx" ON "barga_agent_publish_requests" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_concurrency_key_idx" ON "payload_jobs" USING btree ("concurrency_key");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_seo_services_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_services_id");
  CREATE INDEX "payload_locked_documents_rels_seo_communes_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_communes_id");
  CREATE INDEX "payload_locked_documents_rels_seo_local_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_local_pages_id");
  CREATE INDEX "payload_locked_documents_rels_seo_usage_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_usage_id");
  CREATE INDEX "payload_locked_documents_rels_seo_keyword_cache_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_keyword_cache_id");
  CREATE INDEX "payload_locked_documents_rels_seo_data_cache_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_data_cache_id");
  CREATE INDEX "payload_locked_documents_rels_seo_data_tasks_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_data_tasks_id");
  CREATE INDEX "payload_locked_documents_rels_seo_tracked_keywords_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_tracked_keywords_id");
  CREATE INDEX "payload_locked_documents_rels_seo_rank_snapshots_id_idx" ON "payload_locked_documents_rels" USING btree ("seo_rank_snapshots_id");
  CREATE INDEX "payload_locked_documents_rels_social_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("social_posts_id");
  CREATE INDEX "payload_locked_documents_rels_business_cards_id_idx" ON "payload_locked_documents_rels" USING btree ("business_cards_id");
  CREATE INDEX "payload_locked_documents_rels_business_card_consents_id_idx" ON "payload_locked_documents_rels" USING btree ("business_card_consents_id");
  CREATE INDEX "payload_locked_documents_rels_business_card_subscribers__idx" ON "payload_locked_documents_rels" USING btree ("business_card_subscribers_id");
  CREATE INDEX "payload_locked_documents_rels_business_card_stats_id_idx" ON "payload_locked_documents_rels" USING btree ("business_card_stats_id");
  CREATE INDEX "payload_locked_documents_rels_business_card_holder_acces_idx" ON "payload_locked_documents_rels" USING btree ("business_card_holder_access_id");
  CREATE INDEX "payload_locked_documents_rels_business_card_wallet_devic_idx" ON "payload_locked_documents_rels" USING btree ("business_card_wallet_devices_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_conversations__idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_conversations_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_memories_id_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_memories_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_recipes_id_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_recipes_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_feedback_id_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_feedback_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_actions_id_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_actions_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_links_id_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_links_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_tasks_id_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_tasks_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_brand_changes__idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_brand_changes_id");
  CREATE INDEX "payload_locked_documents_rels_barga_agent_publish_reques_idx" ON "payload_locked_documents_rels" USING btree ("barga_agent_publish_requests_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "business_cards_settings_languages_order_idx" ON "business_cards_settings_languages" USING btree ("order");
  CREATE INDEX "business_cards_settings_languages_parent_idx" ON "business_cards_settings_languages" USING btree ("parent_id");
  CREATE INDEX "business_cards_settings_purposes_order_idx" ON "business_cards_settings_purposes" USING btree ("_order");
  CREATE INDEX "business_cards_settings_purposes_parent_id_idx" ON "business_cards_settings_purposes" USING btree ("_parent_id");
  CREATE INDEX "business_cards_settings_logo_idx" ON "business_cards_settings" USING btree ("logo_id");
  CREATE INDEX "business_cards_settings_background_image_idx" ON "business_cards_settings" USING btree ("background_image_id");
  CREATE INDEX "barga_brand_services_order_idx" ON "barga_brand_services" USING btree ("_order");
  CREATE INDEX "barga_brand_services_parent_id_idx" ON "barga_brand_services" USING btree ("_parent_id");
  CREATE INDEX "barga_brand_zones_order_idx" ON "barga_brand_zones" USING btree ("_order");
  CREATE INDEX "barga_brand_zones_parent_id_idx" ON "barga_brand_zones" USING btree ("_parent_id");
  CREATE INDEX "barga_brand_examples_order_idx" ON "barga_brand_examples" USING btree ("_order");
  CREATE INDEX "barga_brand_examples_parent_id_idx" ON "barga_brand_examples" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "seo_services_highlights" CASCADE;
  DROP TABLE "seo_services" CASCADE;
  DROP TABLE "seo_communes" CASCADE;
  DROP TABLE "seo_communes_texts" CASCADE;
  DROP TABLE "seo_local_pages_blocks" CASCADE;
  DROP TABLE "seo_local_pages_faq" CASCADE;
  DROP TABLE "seo_local_pages" CASCADE;
  DROP TABLE "seo_usage" CASCADE;
  DROP TABLE "seo_keyword_cache" CASCADE;
  DROP TABLE "seo_data_cache" CASCADE;
  DROP TABLE "seo_data_tasks" CASCADE;
  DROP TABLE "seo_tracked_keywords" CASCADE;
  DROP TABLE "seo_rank_snapshots" CASCADE;
  DROP TABLE "social_posts_media" CASCADE;
  DROP TABLE "social_posts_targets" CASCADE;
  DROP TABLE "social_posts" CASCADE;
  DROP TABLE "business_cards_contacts" CASCADE;
  DROP TABLE "business_cards_socials" CASCADE;
  DROP TABLE "business_cards_blocks" CASCADE;
  DROP TABLE "business_cards_translations" CASCADE;
  DROP TABLE "business_cards" CASCADE;
  DROP TABLE "_business_cards_v_version_contacts" CASCADE;
  DROP TABLE "_business_cards_v_version_socials" CASCADE;
  DROP TABLE "_business_cards_v_version_blocks" CASCADE;
  DROP TABLE "_business_cards_v_version_translations" CASCADE;
  DROP TABLE "_business_cards_v" CASCADE;
  DROP TABLE "business_card_consents_purposes" CASCADE;
  DROP TABLE "business_card_consents" CASCADE;
  DROP TABLE "business_card_subscribers" CASCADE;
  DROP TABLE "business_card_stats" CASCADE;
  DROP TABLE "business_card_holder_access" CASCADE;
  DROP TABLE "business_card_wallet_devices" CASCADE;
  DROP TABLE "barga_agent_conversations" CASCADE;
  DROP TABLE "barga_agent_memories" CASCADE;
  DROP TABLE "barga_agent_recipes_parameters" CASCADE;
  DROP TABLE "barga_agent_recipes" CASCADE;
  DROP TABLE "barga_agent_recipes_texts" CASCADE;
  DROP TABLE "barga_agent_feedback" CASCADE;
  DROP TABLE "barga_agent_actions" CASCADE;
  DROP TABLE "barga_agent_links" CASCADE;
  DROP TABLE "barga_agent_tasks" CASCADE;
  DROP TABLE "barga_agent_tasks_rels" CASCADE;
  DROP TABLE "barga_agent_brand_changes" CASCADE;
  DROP TABLE "barga_agent_publish_requests" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "barga_platform" CASCADE;
  DROP TABLE "seo_settings" CASCADE;
  DROP TABLE "barga_social_settings" CASCADE;
  DROP TABLE "business_cards_settings_languages" CASCADE;
  DROP TABLE "business_cards_settings_purposes" CASCADE;
  DROP TABLE "business_cards_settings" CASCADE;
  DROP TABLE "barga_brand_services" CASCADE;
  DROP TABLE "barga_brand_zones" CASCADE;
  DROP TABLE "barga_brand_examples" CASCADE;
  DROP TABLE "barga_brand" CASCADE;
  DROP TABLE "barga_agent_settings" CASCADE;
  DROP TABLE "payload_jobs_stats" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_seo_local_pages_status";
  DROP TYPE "public"."enum_seo_local_pages_sync_google_index";
  DROP TYPE "public"."enum_seo_usage_provider";
  DROP TYPE "public"."enum_seo_data_tasks_status";
  DROP TYPE "public"."enum_seo_rank_snapshots_device";
  DROP TYPE "public"."enum_social_posts_status";
  DROP TYPE "public"."enum_social_posts_origin";
  DROP TYPE "public"."enum_business_cards_contacts_kind";
  DROP TYPE "public"."enum_business_cards_socials_network";
  DROP TYPE "public"."enum_business_cards_blocks_block";
  DROP TYPE "public"."enum_business_cards_translations_locale";
  DROP TYPE "public"."enum_business_cards_template";
  DROP TYPE "public"."enum_business_cards_photo_shape";
  DROP TYPE "public"."enum_business_cards_indexing";
  DROP TYPE "public"."enum_business_cards_status";
  DROP TYPE "public"."enum__business_cards_v_version_contacts_kind";
  DROP TYPE "public"."enum__business_cards_v_version_socials_network";
  DROP TYPE "public"."enum__business_cards_v_version_blocks_block";
  DROP TYPE "public"."enum__business_cards_v_version_translations_locale";
  DROP TYPE "public"."enum__business_cards_v_version_template";
  DROP TYPE "public"."enum__business_cards_v_version_photo_shape";
  DROP TYPE "public"."enum__business_cards_v_version_indexing";
  DROP TYPE "public"."enum__business_cards_v_version_status";
  DROP TYPE "public"."enum_business_card_consents_source";
  DROP TYPE "public"."enum_business_card_stats_type";
  DROP TYPE "public"."enum_business_card_stats_source";
  DROP TYPE "public"."enum_barga_agent_conversations_channel";
  DROP TYPE "public"."enum_barga_agent_memories_scope";
  DROP TYPE "public"."enum_barga_agent_memories_status";
  DROP TYPE "public"."enum_barga_agent_memories_source";
  DROP TYPE "public"."enum_barga_agent_recipes_status";
  DROP TYPE "public"."enum_barga_agent_feedback_decision";
  DROP TYPE "public"."enum_barga_agent_actions_channel";
  DROP TYPE "public"."enum_barga_agent_actions_status";
  DROP TYPE "public"."enum_barga_agent_links_platform";
  DROP TYPE "public"."enum_barga_agent_links_status";
  DROP TYPE "public"."enum_barga_agent_tasks_kind";
  DROP TYPE "public"."enum_barga_agent_tasks_frequency";
  DROP TYPE "public"."enum_barga_agent_brand_changes_status";
  DROP TYPE "public"."enum_barga_agent_publish_requests_kind";
  DROP TYPE "public"."enum_barga_agent_publish_requests_status";
  DROP TYPE "public"."enum_barga_agent_publish_requests_channel";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_barga_platform_status_report_last_health";
  DROP TYPE "public"."enum_seo_settings_rhythm_mode";
  DROP TYPE "public"."enum_seo_settings_ai_provider";
  DROP TYPE "public"."enum_seo_settings_data_positions_every";
  DROP TYPE "public"."enum_business_cards_settings_languages";
  DROP TYPE "public"."enum_business_cards_settings_template";
  DROP TYPE "public"."enum_business_cards_settings_photo_shape";
  DROP TYPE "public"."enum_business_cards_settings_default_indexing";
  DROP TYPE "public"."enum_business_cards_settings_primary_language";
  DROP TYPE "public"."enum_barga_brand_tone";
  DROP TYPE "public"."enum_barga_brand_address";`)
}
