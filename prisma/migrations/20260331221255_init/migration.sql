/*
  Warnings:

  - You are about to drop the column `number` on the `Room` table. All the data in the column will be lost.
  - Added the required column `participantsCount` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `purpose` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `floor` to the `Room` table without a default value. This is not possible if the table is not empty.
  - Made the column `name` on table `Room` required. This step will fail if there are existing NULL values in that column.
  - Made the column `name` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('ACTIVE', 'CANCELLED', 'COMPLETED');

-- DropIndex
DROP INDEX "Room_number_key";

-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "comments" TEXT,
ADD COLUMN     "participantsCount" INTEGER NOT NULL,
ADD COLUMN     "purpose" TEXT NOT NULL,
ADD COLUMN     "status" "BookingStatus" NOT NULL DEFAULT 'ACTIVE';

-- AlterTable
ALTER TABLE "Room" DROP COLUMN "number",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "floor" INTEGER NOT NULL,
ADD COLUMN     "hasBoard" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "hasProjector" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ALTER COLUMN "name" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "department" TEXT,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "name" SET DEFAULT 'Anonymous';
