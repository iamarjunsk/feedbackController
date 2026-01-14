-- CreateIndex
CREATE INDEX "Feedback_projectId_createdAt_idx" ON "Feedback"("projectId", "createdAt");

-- CreateIndex
CREATE INDEX "Feedback_projectId_status_idx" ON "Feedback"("projectId", "status");

-- CreateIndex
CREATE INDEX "Feedback_projectId_type_idx" ON "Feedback"("projectId", "type");
