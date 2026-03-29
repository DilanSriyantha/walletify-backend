/*
  Warnings:

  - The primary key for the `Logbook` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `LogbookRecord` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `User` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- DropForeignKey
ALTER TABLE `Logbook` DROP FOREIGN KEY `Logbook_userId_fkey`;

-- DropForeignKey
ALTER TABLE `LogbookRecord` DROP FOREIGN KEY `LogbookRecord_logbookId_fkey`;

-- DropIndex
DROP INDEX `Logbook_userId_fkey` ON `Logbook`;

-- DropIndex
DROP INDEX `LogbookRecord_logbookId_fkey` ON `LogbookRecord`;

-- AlterTable
ALTER TABLE `Logbook` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `userId` VARCHAR(191) NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `LogbookRecord` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    MODIFY `logbookId` VARCHAR(191) NULL,
    ADD PRIMARY KEY (`id`);

-- AlterTable
ALTER TABLE `User` DROP PRIMARY KEY,
    MODIFY `id` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`id`);

-- AddForeignKey
ALTER TABLE `Logbook` ADD CONSTRAINT `Logbook_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LogbookRecord` ADD CONSTRAINT `LogbookRecord_logbookId_fkey` FOREIGN KEY (`logbookId`) REFERENCES `Logbook`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
