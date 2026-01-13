/*
  Warnings:

  - You are about to drop the `Onboarding` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'NON_BINARY');

-- CreateEnum
CREATE TYPE "ExerciseLevel" AS ENUM ('NEVER', 'SOMETIMES', 'OFTEN', 'DAILY');

-- CreateEnum
CREATE TYPE "EducationLevel" AS ENUM ('HIGH_SCHOOL', 'BACHELORS', 'MASTERS', 'PHD', 'OTHER');

-- CreateEnum
CREATE TYPE "Drinking" AS ENUM ('NO', 'SOMETIMES', 'SOCIALLY', 'OFTEN');

-- CreateEnum
CREATE TYPE "Smoking" AS ENUM ('NO', 'OCCASIONALLY', 'YES');

-- CreateEnum
CREATE TYPE "LookingFor" AS ENUM ('FRIENDSHIP', 'CASUAL', 'RELATIONSHIP', 'LONG_TERM', 'MARRIAGE');

-- CreateEnum
CREATE TYPE "Religion" AS ENUM ('HINDU', 'MUSLIM', 'CHRISTIAN', 'SIKH', 'BUDDHIST', 'JAIN', 'SPIRITUAL', 'ATHEIST', 'OTHER');

-- CreateEnum
CREATE TYPE "StarSign" AS ENUM ('ARIES', 'TAURUS', 'GEMINI', 'CANCER', 'LEO', 'VIRGO', 'LIBRA', 'SCORPIO', 'SAGITTARIUS', 'CAPRICORN', 'AQUARIUS', 'PISCES');

-- DropForeignKey
ALTER TABLE "Onboarding" DROP CONSTRAINT "Onboarding_userId_fkey";

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "age" INTEGER,
ADD COLUMN     "bio" TEXT,
ADD COLUMN     "drinking" "Drinking",
ADD COLUMN     "educationLevel" "EducationLevel",
ADD COLUMN     "exercise" "ExerciseLevel",
ADD COLUMN     "gender" "Gender",
ADD COLUMN     "height" INTEGER,
ADD COLUMN     "hometown" TEXT,
ADD COLUMN     "interests" TEXT[],
ADD COLUMN     "languages" TEXT[],
ADD COLUMN     "location" TEXT,
ADD COLUMN     "lookingFor" "LookingFor",
ADD COLUMN     "qualities" TEXT[],
ADD COLUMN     "religion" "Religion",
ADD COLUMN     "smoking" "Smoking",
ADD COLUMN     "starSign" "StarSign",
ADD COLUMN     "work" TEXT;

-- DropTable
DROP TABLE "Onboarding";

-- CreateTable
CREATE TABLE "Prompt" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Prompt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Photo" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Photo_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Prompt" ADD CONSTRAINT "Prompt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Photo" ADD CONSTRAINT "Photo_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
