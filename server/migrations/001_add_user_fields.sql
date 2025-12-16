-- Migration: add created_at and is_active to user table
ALTER TABLE `user`
  ADD COLUMN `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP AFTER `profile_picture`,
  ADD COLUMN `is_active` TINYINT(1) DEFAULT 1 AFTER `created_at`;
