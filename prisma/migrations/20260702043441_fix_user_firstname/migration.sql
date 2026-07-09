/*
  Warnings:

  - You are about to drop the column `firstNamee` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "firstNamee",
ADD COLUMN     "firstName" TEXT;
