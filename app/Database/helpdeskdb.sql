-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Εξυπηρετητής: 127.0.0.1
-- Χρόνος δημιουργίας: 27 Φεβ 2026 στις 18:03:19
-- Έκδοση διακομιστή: 10.4.32-MariaDB
-- Έκδοση PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Βάση δεδομένων: `helpdeskdb`
--

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `announcement`
--

CREATE TABLE `announcement` (
  `id` int(11) NOT NULL,
  `Title` text DEFAULT NULL,
  `Content` text DEFAULT NULL,
  `Photos` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`Photos`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `announcement`
--

INSERT INTO `announcement` (`id`, `Title`, `Content`, `Photos`) VALUES
(15, 'Welcome', 'Welcome to our company! It is nice to meet you.', '[\"images/announcements/99904084-a089-4fe0-b438-8cc1df3d21e5.jpg\"]');

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `category`
--

CREATE TABLE `category` (
  `id` int(11) NOT NULL,
  `title` varchar(50) NOT NULL,
  `priority` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `category`
--

INSERT INTO `category` (`id`, `title`, `priority`) VALUES
(1, 'Networking Issue', 1),
(2, 'System Access Issue', 2),
(3, 'Hardware Issue', 3),
(4, 'Software Issue', 4),
(5, 'Other', 5);

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `inprogressissues`
--

CREATE TABLE `inprogressissues` (
  `id` int(11) NOT NULL,
  `FromUser` varchar(50) DEFAULT NULL,
  `Category` varchar(50) DEFAULT NULL,
  `Priority` int(11) DEFAULT NULL,
  `Title` varchar(50) DEFAULT NULL,
  `Content` varchar(50) DEFAULT NULL,
  `Photos` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`Photos`)),
  `Comments` longtext DEFAULT NULL,
  `State` varchar(50) DEFAULT NULL,
  `Technician` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `inprogressissues`
--

INSERT INTO `inprogressissues` (`id`, `FromUser`, `Category`, `Priority`, `Title`, `Content`, `Photos`, `Comments`, `State`, `Technician`) VALUES
(28, 'helen', 'Hardware Issue', 1, 'Computer #34', ' My computer does not turn on. Please send someone', '[]', 'We will send Liana', 'In Progress', 'lika'),
(29, 'alex', 'Other', 0, 'VIRUS', ' I think i downloaded the wrong version of roblox.', '[]', 'Oh my god! Sending Chris over.', 'Resolved', 'chris');

-- --------------------------------------------------------

--
-- Δομή πίνακα για τον πίνακα `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `Name` varchar(50) DEFAULT NULL,
  `Surname` varchar(50) DEFAULT NULL,
  `Country` varchar(50) DEFAULT NULL,
  `City` varchar(50) DEFAULT NULL,
  `Address` varchar(50) DEFAULT NULL,
  `Email` varchar(50) DEFAULT NULL,
  `Username` varchar(50) DEFAULT NULL,
  `Password` varchar(50) DEFAULT NULL,
  `Role` varchar(20) DEFAULT NULL,
  `PhotoProfile` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`PhotoProfile`))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Άδειασμα δεδομένων του πίνακα `users`
--

INSERT INTO `users` (`id`, `Name`, `Surname`, `Country`, `City`, `Address`, `Email`, `Username`, `Password`, `Role`, `PhotoProfile`) VALUES
(1, 'konna', 'lentza', 'Ethiopia', 'Dembī Dolo', 'na', 'ntinal039@gmail.com', 'konna', 'nantia', 'admin', NULL),
(25, 'Eleni', 'Markakou', 'Greece', 'Néa Ionía', 'Kapou', 'elenimark@gmail.com', 'helen', 'eleni', 'user', NULL),
(26, 'Liana', 'Krivoi', 'Aruba', 'Santa Cruz', 'Arubiana', 'lianitsakrivoi@gmail.com', 'lika', 'popo', 'technician', NULL),
(27, 'Chris', 'Colombos', 'Colombia', 'La Merced', 'Colobiana', 'chrisC@gmail.com', 'chris', 'chris', 'technician', NULL),
(28, 'alex', 'Komninos', 'Lebanon', 'Bcharré', 'Lebaniana', 'alex@gmail.com', 'alex', 'alex', 'user', NULL);

--
-- Ευρετήρια για άχρηστους πίνακες
--

--
-- Ευρετήρια για πίνακα `announcement`
--
ALTER TABLE `announcement`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ix_announcement_id` (`id`);

--
-- Ευρετήρια για πίνακα `category`
--
ALTER TABLE `category`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id` (`id`);

--
-- Ευρετήρια για πίνακα `inprogressissues`
--
ALTER TABLE `inprogressissues`
  ADD PRIMARY KEY (`id`),
  ADD KEY `ix_inprogressissues_id` (`id`);

--
-- Ευρετήρια για πίνακα `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Email` (`Email`),
  ADD KEY `ix_users_id` (`id`);

--
-- AUTO_INCREMENT για άχρηστους πίνακες
--

--
-- AUTO_INCREMENT για πίνακα `announcement`
--
ALTER TABLE `announcement`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT για πίνακα `inprogressissues`
--
ALTER TABLE `inprogressissues`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT για πίνακα `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
