-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "imageUrl" TEXT;

-- AlterTable
ALTER TABLE "ProductImage" ADD COLUMN     "url" TEXT,
ALTER COLUMN "bg" DROP NOT NULL;
