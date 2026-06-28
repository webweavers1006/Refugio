-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MASCULINO', 'FEMENINO');

-- AlterTable
ALTER TABLE "familiares" ADD COLUMN     "genero" "Gender";

-- AlterTable
ALTER TABLE "refugiados" ADD COLUMN     "genero" "Gender";
