/*
  Warnings:

  - Changed the type of `status` on the `OnRampTransactions` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "TransactionStatus" AS ENUM ('Processing', 'Success', 'Error');

-- AlterTable
ALTER TABLE "OnRampTransactions" DROP COLUMN "status",
ADD COLUMN     "status" "TransactionStatus" NOT NULL;
