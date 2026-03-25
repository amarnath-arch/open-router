/*
  Warnings:

  - Added the required column `status` to the `OnRampTransactions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "OnRampTransactions" ADD COLUMN     "status" BOOLEAN NOT NULL;
