/*
  Warnings:

  - You are about to drop the column `comments` on the `Booking` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Booking" DROP COLUMN "comments",
ADD COLUMN     "comment" TEXT;
