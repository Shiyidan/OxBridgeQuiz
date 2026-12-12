-- CreateTable
CREATE TABLE `MistakeRedo` (
    `id` VARCHAR(191) NOT NULL,
    `summaryId` VARCHAR(191) NOT NULL,
    `requestId` VARCHAR(64) NOT NULL,
    `examRecordId` VARCHAR(191) NOT NULL,
    `selectedAnswer` VARCHAR(64) NOT NULL,
    `isCorrect` BOOLEAN NOT NULL,
    `durationSeconds` INTEGER NOT NULL,
    `submittedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `MistakeRedo_summaryId_submittedAt_idx`(`summaryId`, `submittedAt`),
    UNIQUE INDEX `MistakeRedo_summaryId_requestId_key`(`summaryId`, `requestId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `MistakeRedo` ADD CONSTRAINT `MistakeRedo_summaryId_fkey` FOREIGN KEY (`summaryId`) REFERENCES `WrongQuestionSummary`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

