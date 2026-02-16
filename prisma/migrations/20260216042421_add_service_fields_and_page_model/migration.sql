-- AlterTable
ALTER TABLE "Service" ADD COLUMN "executionSteps" TEXT;
ALTER TABLE "Service" ADD COLUMN "priceBeforeDiscount" REAL;
ALTER TABLE "Service" ADD COLUMN "seoDescription" TEXT;
ALTER TABLE "Service" ADD COLUMN "seoTitle" TEXT;
ALTER TABLE "Service" ADD COLUMN "timeline" TEXT;

-- CreateTable
CREATE TABLE "Page" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Page_slug_key" ON "Page"("slug");
