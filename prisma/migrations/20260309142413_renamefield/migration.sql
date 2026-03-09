/*
  Warnings:

  - You are about to drop the column `varient` on the `Voice` table. All the data in the column will be lost.
  - Added the required column `variant` to the `Voice` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Voice_varient_idx";

-- AlterTable
ALTER TABLE "Voice" DROP COLUMN "varient",
ADD COLUMN     "variant" "VoiceVariant" NOT NULL;

-- CreateIndex
CREATE INDEX "Voice_variant_idx" ON "Voice"("variant");
