/*
  Warnings:

  - You are about to drop the column `user_id` on the `Note` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Note" DROP CONSTRAINT "Note_user_id_fkey";

-- AlterTable
ALTER TABLE "Note" DROP COLUMN "user_id",
ALTER COLUMN "archived" SET DEFAULT false;
