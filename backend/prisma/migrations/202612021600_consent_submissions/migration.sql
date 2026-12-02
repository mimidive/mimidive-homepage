CREATE TABLE `consent_submissions` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `user_id` INTEGER NOT NULL,
  `signer_name` VARCHAR(191) NOT NULL,
  `signature_data_url` LONGTEXT NOT NULL,
  `photo_consent` BOOLEAN NOT NULL DEFAULT false,
  `health_note` TEXT NULL,
  `is_minor` BOOLEAN NOT NULL DEFAULT false,
  `guardian_name` VARCHAR(191) NULL,
  `guardian_phone` VARCHAR(191) NULL,
  `guardian_relation` VARCHAR(191) NULL,
  `guardian_signature_data_url` LONGTEXT NULL,
  `version` VARCHAR(191) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `consent_submissions_user_id_idx`(`user_id`),
  PRIMARY KEY (`id`),
  CONSTRAINT `consent_submissions_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE `consent_submission_items` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `submission_id` INTEGER NOT NULL,
  `code` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `required` BOOLEAN NOT NULL,
  `agreed` BOOLEAN NOT NULL,
  `body` LONGTEXT NOT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `consent_submission_items_submission_id_fkey` FOREIGN KEY (`submission_id`) REFERENCES `consent_submissions`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
