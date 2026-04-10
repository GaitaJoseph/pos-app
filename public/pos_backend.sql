-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 14, 2026 at 08:42 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `pos_backend`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('laravel-cache-356a192b7913b04c54574d18c28d46e6395428ab', 'i:12;', 1771091397),
('laravel-cache-356a192b7913b04c54574d18c28d46e6395428ab:timer', 'i:1771091397;', 1771091397),
('laravel-cache-5c785c036466adea360111aa28563bfd556b5fba', 'i:2;', 1771091387),
('laravel-cache-5c785c036466adea360111aa28563bfd556b5fba:timer', 'i:1771091387;', 1771091387);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `categoryName` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `user_id`, `categoryName`, `created_at`, `updated_at`) VALUES
(2, 1, 'Exercise Books', '2026-01-30 04:17:15', '2026-01-30 04:17:15'),
(3, 1, 'Text Books', '2026-01-30 04:19:19', '2026-01-30 04:19:19'),
(4, 1, 'Bags', '2026-01-30 04:19:33', '2026-01-30 04:19:33'),
(5, 1, 'Pens', '2026-01-30 04:19:41', '2026-01-30 04:19:41'),
(6, 1, 'Pencils', '2026-01-30 04:19:49', '2026-01-30 04:19:49'),
(10, 1, 'Geometrical sets', '2026-02-14 09:17:03', '2026-02-14 09:17:03'),
(11, 1, 'School Sweaters', '2026-02-14 09:17:35', '2026-02-14 09:17:35'),
(12, 1, 'School trousers', '2026-02-14 09:17:57', '2026-02-14 09:17:57'),
(13, 1, 'School Shirts', '2026-02-14 09:18:19', '2026-02-14 09:18:19'),
(14, 1, 'Revision Books', '2026-02-14 09:18:33', '2026-02-14 09:18:33'),
(15, 1, 'English Set Books', '2026-02-14 09:18:46', '2026-02-14 09:18:46'),
(16, 1, 'Kiswahili Set Books', '2026-02-14 09:19:03', '2026-02-14 09:19:03');

-- --------------------------------------------------------

--
-- Table structure for table `expenses`
--

CREATE TABLE `expenses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `type` varchar(255) NOT NULL DEFAULT 'bill',
  `reason` varchar(255) NOT NULL,
  `receiver` varchar(255) NOT NULL,
  `required_amount` decimal(10,2) NOT NULL,
  `amount_paid` decimal(8,2) NOT NULL,
  `balance` decimal(8,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `expenses`
--

INSERT INTO `expenses` (`id`, `created_at`, `updated_at`, `user_id`, `type`, `reason`, `receiver`, `required_amount`, `amount_paid`, `balance`) VALUES
(1, '2026-02-12 05:28:50', '2026-02-13 11:14:54', 1, 'Bill', 'Electricity Bill', 'KPLC', 200.00, 100.00, 100.00);

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `malfunctioneds`
--

CREATE TABLE `malfunctioneds` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `selling_price` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total_cost` decimal(10,2) NOT NULL DEFAULT 0.00,
  `total_number_this_product_damaged` int(11) NOT NULL DEFAULT 0,
  `total_cost_for_all_damages` decimal(10,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_01_16_100025_create_categories_table', 1),
(5, '2026_01_16_100026_create_personal_access_tokens_table', 1),
(6, '2026_01_16_154542_create_products_table', 1),
(7, '2026_01_16_155003_create_sells_table', 1),
(8, '2026_01_16_155125_create_returneds_table', 1),
(9, '2026_01_16_155334_create_malfunctioneds_table', 1),
(10, '2026_01_16_155425_create_reports_table', 1),
(11, '2026_01_22_200345_create_sale_items_table', 1),
(12, '2026_01_24_174023_create_expenses_table', 1),
(13, '2026_02_13_174350_create_password_reset_otps_table', 2);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_otps`
--

CREATE TABLE `password_reset_otps` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `otp` varchar(255) NOT NULL,
  `expires_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `quantity` decimal(10,2) NOT NULL DEFAULT 0.00,
  `name` varchar(255) NOT NULL,
  `purchasingPrice` decimal(10,2) NOT NULL DEFAULT 0.00,
  `sellingPrice` decimal(10,2) NOT NULL DEFAULT 0.00,
  `size` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `supplier` varchar(255) DEFAULT NULL,
  `amountPaidToSupplier` decimal(10,2) NOT NULL DEFAULT 0.00,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `user_id`, `category_id`, `quantity`, `name`, `purchasingPrice`, `sellingPrice`, `size`, `description`, `supplier`, `amountPaidToSupplier`, `image`, `created_at`, `updated_at`) VALUES
(4, 1, 4, 10.00, 'Pink School Bag', 300.00, 500.00, 'medium', 'Medium size Kids Bag', 'Gaitech', 3000.00, 'ProductsImage/1771071692-699068cc5936c.jfif', '2026-02-14 09:21:32', '2026-02-14 09:21:32'),
(5, 1, 16, 10.00, 'Nguu Za Jadi', 300.00, 500.00, 'Not available', 'Kiswahili set book', 'Gaitech', 3000.00, 'ProductsImage/1771072058-69906a3ace637.jfif', '2026-02-14 09:27:38', '2026-02-14 09:27:38'),
(6, 1, 5, 10.00, 'Red Bic Pen', 8.00, 15.00, '-', 'Black bic pen', 'Gaitech', 80.00, 'ProductsImage/1771072252-69906afc56c81.jfif', '2026-02-14 09:30:52', '2026-02-14 09:30:52'),
(7, 1, 5, 10.00, 'Red Bic Pen', 8.00, 15.00, 'Null', 'Red bic Pen', 'Gaitech', 80.00, 'ProductsImage/1771072524-69906c0ce72ba.jfif', '2026-02-14 09:35:24', '2026-02-14 09:35:24'),
(8, 1, 13, 9.00, 'School tie', 100.00, 200.00, 'Medium', 'Short sleeved Shirt', 'Gaitech', 3000.00, 'ProductsImage/1771072681-69906ca94c0b0.jfif', '2026-02-14 09:38:01', '2026-02-14 10:42:05'),
(9, 1, 12, 9.00, 'Toughee Shoes', 700.00, 1000.00, '39', 'Toughee shoes', 'Gaitech', 7000.00, 'ProductsImage/1771072846-69906d4e9f17f.jfif', '2026-02-14 09:40:46', '2026-02-14 09:44:24'),
(10, 1, 11, 9.00, 'Blue shool Sweater', 700.00, 1000.00, 'large', 'Blue school sweater', 'Gaitech', 7000.00, 'ProductsImage/1771072931-69906da32bbe6.jfif', '2026-02-14 09:42:11', '2026-02-14 09:44:23');

-- --------------------------------------------------------

--
-- Table structure for table `reports`
--

CREATE TABLE `reports` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `returneds`
--

CREATE TABLE `returneds` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `buyer_phone` varchar(255) NOT NULL,
  `quantity` int(11) NOT NULL,
  `selling_price` decimal(10,2) NOT NULL,
  `total_cost` decimal(10,2) NOT NULL,
  `total_number_this_product_returned` int(11) NOT NULL,
  `total_cost_for_all_returned` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sale_items`
--

CREATE TABLE `sale_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `sell_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `item_name` varchar(255) NOT NULL,
  `unit_price` varchar(255) NOT NULL,
  `quantity` int(11) NOT NULL,
  `sub_totals` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sale_items`
--

INSERT INTO `sale_items` (`id`, `created_at`, `updated_at`, `user_id`, `sell_id`, `product_id`, `item_name`, `unit_price`, `quantity`, `sub_totals`) VALUES
(54, '2026-02-14 09:44:24', '2026-02-14 09:44:24', 1, 23, 10, 'Blue shool Sweater', '1000.00', 1, '1000'),
(55, '2026-02-14 09:44:24', '2026-02-14 09:44:24', 1, 23, 9, 'Toughee Shoes', '1000.00', 1, '1000'),
(56, '2026-02-14 09:44:24', '2026-02-14 09:44:24', 1, 23, 8, 'School tie', '3000.00', 1, '3000');

-- --------------------------------------------------------

--
-- Table structure for table `sells`
--

CREATE TABLE `sells` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `cart_total` decimal(10,2) NOT NULL,
  `paid_amount` decimal(10,2) NOT NULL,
  `discount` decimal(10,2) NOT NULL,
  `balance` decimal(10,2) NOT NULL,
  `paymentMethod` varchar(255) NOT NULL,
  `buyer_name` varchar(255) NOT NULL,
  `buyer_phone` varchar(255) NOT NULL,
  `buyer_contact` varchar(255) NOT NULL,
  `seller_name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sells`
--

INSERT INTO `sells` (`id`, `created_at`, `updated_at`, `user_id`, `cart_total`, `paid_amount`, `discount`, `balance`, `paymentMethod`, `buyer_name`, `buyer_phone`, `buyer_contact`, `seller_name`) VALUES
(1, '2026-02-01 11:06:57', '2026-02-07 07:01:57', 1, 2000.00, 1950.00, 50.00, 0.00, 'M-pesa', 'Joseph', '0798869590', 'Buyer', 'josgait1@gmail.com'),
(3, '2026-02-01 12:58:55', '2026-02-07 07:01:08', 1, 2000.00, 1990.00, 10.00, 0.00, 'M-pesa', 'Joseph', 'Gaita', 'Buyer', 'josgait1@gmail.com'),
(5, '2026-02-01 14:35:24', '2026-02-03 16:22:21', 1, 20.00, 20.00, 0.00, 0.00, 'Cash-Payment', 'Esther', '0797459919', 'Buyer', 'josgait1@gmail.com'),
(6, '2026-02-01 14:35:39', '2026-02-03 16:27:26', 1, 20.00, 20.00, 0.00, 0.00, 'Cash-Payment', 'Wanjiru', '0797459919', 'Buyer', 'josgait1@gmail.com'),
(9, '2026-02-03 16:30:03', '2026-02-06 08:15:23', 1, 100.00, 100.00, 0.00, 0.00, 'M-pesa', 'Joseph Gaita', '0798869590', 'Buyer', 'josgait1@gmail.com'),
(10, '2026-02-06 08:24:23', '2026-02-07 09:04:41', 1, 160.00, 160.00, 0.00, 0.00, 'Cash-Payment', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(11, '2026-02-06 08:24:54', '2026-02-07 09:21:06', 1, 160.00, 160.00, 0.00, 0.00, 'Cash-Payment', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(12, '2026-02-07 10:08:44', '2026-02-07 10:08:44', 1, 4000.00, 3800.00, 200.00, 0.00, 'Cash-Payment', 'jj', '12345677889', 'Buyer', 'josgait1@gmail.com'),
(13, '2026-02-07 10:09:11', '2026-02-14 08:32:27', 1, 4000.00, 3900.00, 100.00, 0.00, 'Cash-Payment', 'jj', '12345677889', 'Buyer', 'josgait1@gmail.com'),
(14, '2026-02-08 03:36:37', '2026-02-14 08:41:52', 1, 40.00, 30.00, 0.00, 10.00, 'M-pesa', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(15, '2026-02-08 03:36:48', '2026-02-08 03:36:48', 1, 40.00, 40.00, 0.00, 0.00, 'M-pesa', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(16, '2026-02-08 03:38:02', '2026-02-14 08:25:25', 1, 2000.00, 2000.00, 0.00, 0.00, 'M-pesa', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(17, '2026-02-08 14:56:29', '2026-02-14 08:33:05', 1, 2000.00, 2000.00, 0.00, 0.00, 'Cash-Payment', 'Not Available', '12345678900', 'Buyer', 'josgait1@gmail.com'),
(18, '2026-02-08 16:38:12', '2026-02-13 11:24:55', 1, 4000.00, 4000.00, 0.00, 0.00, 'Cash-Payment', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(19, '2026-02-13 04:26:51', '2026-02-13 04:26:51', 1, 40.00, 40.00, 0.00, 0.00, 'Cash-Payment', 'jose', '123456789', 'Buyer', 'josgait1@gmail.com'),
(20, '2026-02-13 04:27:34', '2026-02-14 06:34:48', 1, 40.00, 40.00, 0.00, 0.00, 'M-pesa Payment', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(21, '2026-02-13 04:29:17', '2026-02-14 06:49:54', 1, 20.00, 15.00, 5.00, 0.00, 'Cash-Payment', 'Mary', 'Not Available', 'Buyer', 'josgait1@gmail.com'),
(23, '2026-02-14 09:44:23', '2026-02-14 09:44:23', 1, 5000.00, 4990.00, 10.00, 0.00, 'Cash-Payment', 'Not Available', 'Not Available', 'Buyer', 'josgait1@gmail.com');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Joseph', 'josgait1@gmail.com', NULL, '$2y$12$.3JaW.iGpA8RRDgc8b0EQ.zOyn13aO0tOzB/aENABP.QCm/PjdXJO', NULL, '2026-01-30 04:09:02', '2026-01-30 04:09:02');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categories_user_id_foreign` (`user_id`);

--
-- Indexes for table `expenses`
--
ALTER TABLE `expenses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `expenses_user_id_foreign` (`user_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `malfunctioneds`
--
ALTER TABLE `malfunctioneds`
  ADD PRIMARY KEY (`id`),
  ADD KEY `malfunctioneds_user_id_foreign` (`user_id`),
  ADD KEY `malfunctioneds_product_id_foreign` (`product_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_otps`
--
ALTER TABLE `password_reset_otps`
  ADD PRIMARY KEY (`id`),
  ADD KEY `password_reset_otps_user_id_expires_at_index` (`user_id`,`expires_at`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `products_user_id_foreign` (`user_id`),
  ADD KEY `products_category_id_foreign` (`category_id`);

--
-- Indexes for table `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `returneds`
--
ALTER TABLE `returneds`
  ADD PRIMARY KEY (`id`),
  ADD KEY `returneds_user_id_foreign` (`user_id`),
  ADD KEY `returneds_product_id_foreign` (`product_id`);

--
-- Indexes for table `sale_items`
--
ALTER TABLE `sale_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sale_items_user_id_foreign` (`user_id`),
  ADD KEY `sale_items_sell_id_foreign` (`sell_id`),
  ADD KEY `sale_items_product_id_foreign` (`product_id`);

--
-- Indexes for table `sells`
--
ALTER TABLE `sells`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sells_user_id_foreign` (`user_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `expenses`
--
ALTER TABLE `expenses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `malfunctioneds`
--
ALTER TABLE `malfunctioneds`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `password_reset_otps`
--
ALTER TABLE `password_reset_otps`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `reports`
--
ALTER TABLE `reports`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `returneds`
--
ALTER TABLE `returneds`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `sale_items`
--
ALTER TABLE `sale_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=57;

--
-- AUTO_INCREMENT for table `sells`
--
ALTER TABLE `sells`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `categories`
--
ALTER TABLE `categories`
  ADD CONSTRAINT `categories_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `expenses`
--
ALTER TABLE `expenses`
  ADD CONSTRAINT `expenses_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `malfunctioneds`
--
ALTER TABLE `malfunctioneds`
  ADD CONSTRAINT `malfunctioneds_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `malfunctioneds_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `password_reset_otps`
--
ALTER TABLE `password_reset_otps`
  ADD CONSTRAINT `password_reset_otps_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `products_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `returneds`
--
ALTER TABLE `returneds`
  ADD CONSTRAINT `returneds_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `returneds_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sale_items`
--
ALTER TABLE `sale_items`
  ADD CONSTRAINT `sale_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sale_items_sell_id_foreign` FOREIGN KEY (`sell_id`) REFERENCES `sells` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sale_items_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sells`
--
ALTER TABLE `sells`
  ADD CONSTRAINT `sells_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
