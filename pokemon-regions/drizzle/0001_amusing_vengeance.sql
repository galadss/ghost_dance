CREATE TABLE `pokemon_strategies` (
	`id` int AUTO_INCREMENT NOT NULL,
	`region` varchar(32) NOT NULL,
	`trainer` varchar(64) NOT NULL,
	`pokemonName` varchar(64) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `pokemon_strategies_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `strategy_bullet_points` (
	`id` int AUTO_INCREMENT NOT NULL,
	`strategyId` int NOT NULL,
	`parentId` int,
	`text` text NOT NULL,
	`order` int NOT NULL,
	`isExpanded` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `strategy_bullet_points_id` PRIMARY KEY(`id`)
);
