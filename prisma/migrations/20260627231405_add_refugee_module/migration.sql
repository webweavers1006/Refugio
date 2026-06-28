-- CreateEnum
CREATE TYPE "HousingStatus" AS ENUM ('INHABITABLE', 'CON_AFECTACION', 'ESTABLE', 'HABITABLE');

-- CreateEnum
CREATE TYPE "Kinship" AS ENUM ('CONCUBINO', 'CONCUBINA', 'HIJO', 'HIJA', 'PADRE', 'MADRE', 'HERMANO', 'HERMANA', 'ABUELO', 'ABUELA', 'TIO', 'TIA', 'SOBRINO', 'SOBRINA', 'NIETO', 'NIETA');

-- CreateEnum
CREATE TYPE "FamilyCondition" AS ENUM ('DESAPARECIDO', 'HERIDO', 'RESGUARDO', 'ATRAPADO', 'FALLECIDO', 'SANO');

-- CreateEnum
CREATE TYPE "MedicalAttention" AS ENUM ('ATENCION_MEDICA', 'NO_REQUIERE', 'EN_TRATAMIENTO', 'URGENCIA', 'OTRO');

-- CreateTable
CREATE TABLE "refugiados" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nombres" VARCHAR(100) NOT NULL,
    "apellidos" VARCHAR(100) NOT NULL,
    "ci" VARCHAR(20),
    "fecha_nacimiento" TIMESTAMP(3),
    "edad" INTEGER,
    "discapacidad_enfermedad_cronica" VARCHAR(255),
    "telefono" VARCHAR(20),
    "ubicacion_residencia" VARCHAR(255),
    "carga_familiar" INTEGER,
    "estatus_vivienda" "HousingStatus",
    "trabaja" BOOLEAN,
    "estado_id" INTEGER,
    "municipio_id" INTEGER,
    "registrado_por_id" UUID,
    "creado_en" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(6),
    "eliminado_en" TIMESTAMPTZ(6),

    CONSTRAINT "refugiados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "registro_atencion" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "refugiado_id" UUID NOT NULL,
    "procedencia" VARCHAR(255),
    "fecha_rescate" TIMESTAMP(3),
    "lugar_triaje" VARCHAR(255),
    "fecha_ingreso" TIMESTAMP(3),
    "refugio_asignado" VARCHAR(255),
    "fecha_ingreso_refugio" TIMESTAMP(3),
    "poblacion_extra_refugio" VARCHAR(255),
    "fecha_ingreso_extra" TIMESTAMP(3),
    "creado_en" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(6),
    "eliminado_en" TIMESTAMPTZ(6),

    CONSTRAINT "registro_atencion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "familiares" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "refugiado_id" UUID NOT NULL,
    "numero" INTEGER NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "ci" VARCHAR(20),
    "fecha_nacimiento" TIMESTAMP(3),
    "edad" INTEGER,
    "observacion" TEXT,
    "parentesco" "Kinship" NOT NULL,
    "condicion" "FamilyCondition",
    "atencion_medica_especial" "MedicalAttention",
    "discapacidad_enfermedad_cronica" VARCHAR(255),
    "creado_en" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMPTZ(6),
    "eliminado_en" TIMESTAMPTZ(6),

    CONSTRAINT "familiares_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "refugiados_ci_key" ON "refugiados"("ci");

-- CreateIndex
CREATE INDEX "refugiados_ci_idx" ON "refugiados"("ci");

-- CreateIndex
CREATE INDEX "refugiados_estado_id_idx" ON "refugiados"("estado_id");

-- CreateIndex
CREATE INDEX "refugiados_municipio_id_idx" ON "refugiados"("municipio_id");

-- CreateIndex
CREATE UNIQUE INDEX "registro_atencion_refugiado_id_key" ON "registro_atencion"("refugiado_id");

-- CreateIndex
CREATE INDEX "familiares_refugiado_id_idx" ON "familiares"("refugiado_id");

-- AddForeignKey
ALTER TABLE "refugiados" ADD CONSTRAINT "refugiados_estado_id_fkey" FOREIGN KEY ("estado_id") REFERENCES "estados"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "refugiados" ADD CONSTRAINT "refugiados_municipio_id_fkey" FOREIGN KEY ("municipio_id") REFERENCES "municipios"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "refugiados" ADD CONSTRAINT "refugiados_registrado_por_id_fkey" FOREIGN KEY ("registrado_por_id") REFERENCES "usuarios"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "registro_atencion" ADD CONSTRAINT "registro_atencion_refugiado_id_fkey" FOREIGN KEY ("refugiado_id") REFERENCES "refugiados"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "familiares" ADD CONSTRAINT "familiares_refugiado_id_fkey" FOREIGN KEY ("refugiado_id") REFERENCES "refugiados"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
