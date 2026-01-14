CREATE TABLE `interests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(50) NOT NULL,
	`category` varchar(50),
	`icon` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `interests_id` PRIMARY KEY(`id`),
	CONSTRAINT `interests_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `matches` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user1Id` int NOT NULL,
	`user2Id` int NOT NULL,
	`isSuperMatch` boolean NOT NULL DEFAULT false,
	`isUnmatched` boolean NOT NULL DEFAULT false,
	`unmatchedBy` int,
	`matchedAt` timestamp NOT NULL DEFAULT (now()),
	`unmatchedAt` timestamp,
	CONSTRAINT `matches_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`matchId` int NOT NULL,
	`senderId` int NOT NULL,
	`receiverId` int NOT NULL,
	`content` text NOT NULL,
	`isRead` boolean NOT NULL DEFAULT false,
	`readAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('match','message','like','superlike') NOT NULL,
	`title` varchar(255) NOT NULL,
	`body` text,
	`relatedUserId` int,
	`relatedMatchId` int,
	`isRead` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `photos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`url` varchar(500) NOT NULL,
	`order` int NOT NULL DEFAULT 0,
	`isVerified` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `photos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `profiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`displayName` varchar(100) NOT NULL,
	`birthDate` timestamp NOT NULL,
	`gender` enum('male','female','other') NOT NULL,
	`bio` text,
	`city` varchar(100),
	`latitude` float,
	`longitude` float,
	`lookingFor` enum('male','female','everyone') NOT NULL DEFAULT 'everyone',
	`minAge` int NOT NULL DEFAULT 18,
	`maxAge` int NOT NULL DEFAULT 99,
	`maxDistance` int NOT NULL DEFAULT 50,
	`isActive` boolean NOT NULL DEFAULT true,
	`isProfileComplete` boolean NOT NULL DEFAULT false,
	`showMe` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `profiles_id` PRIMARY KEY(`id`),
	CONSTRAINT `profiles_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`reporterId` int NOT NULL,
	`reportedUserId` int NOT NULL,
	`reason` varchar(255) NOT NULL,
	`description` text,
	`status` enum('pending','reviewed','resolved') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`resolvedAt` timestamp,
	CONSTRAINT `reports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `swipes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`fromUserId` int NOT NULL,
	`toUserId` int NOT NULL,
	`action` enum('like','nope','superlike') NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `swipes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `userInterests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`interestId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `userInterests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `user1Id_idx` ON `matches` (`user1Id`);--> statement-breakpoint
CREATE INDEX `user2Id_idx` ON `matches` (`user2Id`);--> statement-breakpoint
CREATE INDEX `matchId_idx` ON `messages` (`matchId`);--> statement-breakpoint
CREATE INDEX `senderId_idx` ON `messages` (`senderId`);--> statement-breakpoint
CREATE INDEX `receiverId_idx` ON `messages` (`receiverId`);--> statement-breakpoint
CREATE INDEX `userId_idx` ON `notifications` (`userId`);--> statement-breakpoint
CREATE INDEX `userId_idx` ON `photos` (`userId`);--> statement-breakpoint
CREATE INDEX `userId_idx` ON `profiles` (`userId`);--> statement-breakpoint
CREATE INDEX `location_idx` ON `profiles` (`latitude`,`longitude`);--> statement-breakpoint
CREATE INDEX `reporterId_idx` ON `reports` (`reporterId`);--> statement-breakpoint
CREATE INDEX `reportedUserId_idx` ON `reports` (`reportedUserId`);--> statement-breakpoint
CREATE INDEX `fromUserId_idx` ON `swipes` (`fromUserId`);--> statement-breakpoint
CREATE INDEX `toUserId_idx` ON `swipes` (`toUserId`);--> statement-breakpoint
CREATE INDEX `unique_swipe` ON `swipes` (`fromUserId`,`toUserId`);--> statement-breakpoint
CREATE INDEX `userId_idx` ON `userInterests` (`userId`);--> statement-breakpoint
CREATE INDEX `interestId_idx` ON `userInterests` (`interestId`);