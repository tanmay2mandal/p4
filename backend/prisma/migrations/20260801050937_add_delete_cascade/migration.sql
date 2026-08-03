-- DropForeignKey
ALTER TABLE `Application` DROP FOREIGN KEY `Application_driveId_fkey`;

-- DropIndex
DROP INDEX `Application_driveId_fkey` ON `Application`;

-- AddForeignKey
ALTER TABLE `Application` ADD CONSTRAINT `Application_driveId_fkey` FOREIGN KEY (`driveId`) REFERENCES `PlacementDrive`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
