/*
  Warnings:

  - The values [CONCUBINA,HIJA,MADRE,HERMANA,ABUELA,TIA,SOBRINA,NIETA] on the enum `Kinship` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Kinship_new" AS ENUM ('CONCUBINO', 'HIJO', 'PADRE', 'HERMANO', 'ABUELO', 'TIO', 'SOBRINO', 'NIETO');
ALTER TABLE "familiares" ALTER COLUMN "parentesco" TYPE "Kinship_new" USING ("parentesco"::text::"Kinship_new");
ALTER TYPE "Kinship" RENAME TO "Kinship_old";
ALTER TYPE "Kinship_new" RENAME TO "Kinship";
DROP TYPE "public"."Kinship_old";
COMMIT;
