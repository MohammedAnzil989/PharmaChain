/*
  Warnings:

  - A unique constraint covering the columns `[orderId]` on the table `DeliveryRequest` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "DeliveryRequest_orderId_key" ON "DeliveryRequest"("orderId");
