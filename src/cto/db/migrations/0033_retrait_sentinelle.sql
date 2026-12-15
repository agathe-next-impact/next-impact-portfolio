-- Retrait de Sentinelle (2026-12-15) : les numéros de veille technique importés
-- de son export quittent les lettres avant le retrait de la valeur d'enum.
DELETE FROM "cto_letters" WHERE "source" = 'sentinelle';--> statement-breakpoint
DROP TABLE "cto_digests" CASCADE;--> statement-breakpoint
DROP TABLE "cto_sentinelle_snapshots" CASCADE;--> statement-breakpoint
ALTER TABLE "cto_letters" ALTER COLUMN "source" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "cto_letters" ALTER COLUMN "source" SET DEFAULT 'atelier'::text;--> statement-breakpoint
DROP TYPE "public"."cto_letter_source";--> statement-breakpoint
CREATE TYPE "public"."cto_letter_source" AS ENUM('atelier', 'signaux-faibles');--> statement-breakpoint
ALTER TABLE "cto_letters" ALTER COLUMN "source" SET DEFAULT 'atelier'::"public"."cto_letter_source";--> statement-breakpoint
ALTER TABLE "cto_letters" ALTER COLUMN "source" SET DATA TYPE "public"."cto_letter_source" USING "source"::"public"."cto_letter_source";--> statement-breakpoint
ALTER TABLE "cto_clients" DROP COLUMN "sentinelle_client_id";--> statement-breakpoint
ALTER TABLE "cto_clients" DROP COLUMN "sentinelle_sync_digest";--> statement-breakpoint
ALTER TABLE "cto_clients" DROP COLUMN "watched_site";--> statement-breakpoint
ALTER TABLE "cto_clients" DROP COLUMN "watch_contact";--> statement-breakpoint
ALTER TABLE "cto_sites" DROP COLUMN "watch";--> statement-breakpoint
DROP TYPE "public"."cto_digest_status";