/*
  Warnings:

  - Added the required column `receiver` to the `P2PTransaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sender` to the `P2PTransaction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "P2PTransaction" ADD COLUMN     "receiver" TEXT NOT NULL,
ADD COLUMN     "sender" TEXT NOT NULL;
