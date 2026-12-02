ALTER TABLE `users` MODIFY `role` ENUM('ADMIN', 'USER', 'STUDENT') NOT NULL DEFAULT 'USER';

CREATE TABLE `student_profiles` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `user_id` INTEGER NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `birth_date` DATE NULL,
  `gender` VARCHAR(191) NULL,
  `phone` VARCHAR(191) NOT NULL,
  `region` VARCHAR(191) NULL,
  `address` TEXT NULL,
  `foot_size_mm` INTEGER NULL,
  `top_size` VARCHAR(191) NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` DATETIME(3) NOT NULL,
  UNIQUE INDEX `student_profiles_user_id_key`(`user_id`),
  PRIMARY KEY (`id`),
  CONSTRAINT `student_profiles_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
