-- CreateEnum
CREATE TYPE "Cargo" AS ENUM ('Administrador', 'Advogado');

-- CreateTable
CREATE TABLE "usuários" (
    "id" TEXT NOT NULL,
    "usuario" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "cargo" "Cargo" NOT NULL DEFAULT 'Advogado',
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "usuários_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuários_usuario_key" ON "usuários"("usuario");
