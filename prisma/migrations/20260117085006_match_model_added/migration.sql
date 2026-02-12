/*
  Warnings:

  - A unique constraint covering the columns `[fromUserId,toUserId]` on the table `Likes` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL,
    "user1Id" TEXT NOT NULL,
    "user2Id" TEXT NOT NULL,

    CONSTRAINT "Match_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Match_user1Id_key" ON "Match"("user1Id");

-- CreateIndex
CREATE UNIQUE INDEX "Match_user2Id_key" ON "Match"("user2Id");

-- CreateIndex
CREATE UNIQUE INDEX "Match_user1Id_user2Id_key" ON "Match"("user1Id", "user2Id");

-- CreateIndex
CREATE UNIQUE INDEX "Likes_fromUserId_toUserId_key" ON "Likes"("fromUserId", "toUserId");

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_user1Id_fkey" FOREIGN KEY ("user1Id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_user2Id_fkey" FOREIGN KEY ("user2Id") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
