-- CreateTable
CREATE TABLE "Reject" (
    "id" TEXT NOT NULL,
    "RejectFromId" TEXT NOT NULL,
    "RejectToId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reject_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Reject_RejectFromId_RejectToId_key" ON "Reject"("RejectFromId", "RejectToId");

-- AddForeignKey
ALTER TABLE "Reject" ADD CONSTRAINT "Reject_RejectFromId_fkey" FOREIGN KEY ("RejectFromId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reject" ADD CONSTRAINT "Reject_RejectToId_fkey" FOREIGN KEY ("RejectToId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
