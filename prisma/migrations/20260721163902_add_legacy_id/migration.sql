-- AlterTable
ALTER TABLE "Product" ADD COLUMN "legacyId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Product_legacyId_key" ON "Product"("legacyId");
