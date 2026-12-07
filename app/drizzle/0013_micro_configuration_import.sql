CREATE TABLE `micro_authorizations` (
	`id` text PRIMARY KEY NOT NULL,
	`data` text NOT NULL,
	`formula_id` text NOT NULL,
	`family` text NOT NULL,
	FOREIGN KEY (`formula_id`) REFERENCES `micro_formulas`(`id`) ON UPDATE no action ON DELETE no action,
	CONSTRAINT `micro_authorization_family` CHECK (`family` IN ('ROSADO','VERDE_AMARILLO'))
);
--> statement-breakpoint
CREATE INDEX `micro_authorization_formula` ON `micro_authorizations` (`formula_id`);
--> statement-breakpoint
CREATE TABLE `micro_import_receipts` (
	`id` text PRIMARY KEY NOT NULL,
	`data` text NOT NULL,
	`package_id` text NOT NULL,
	`content_hash` text NOT NULL,
	`catalog_count` integer NOT NULL,
	`formula_count` integer NOT NULL,
	`actor_id` text NOT NULL,
	`imported_at` text NOT NULL,
	CONSTRAINT `micro_import_receipt_counts` CHECK (catalog_count >= 0 AND formula_count >= 0)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `micro_import_package_identity` ON `micro_import_receipts` (`package_id`);
--> statement-breakpoint
CREATE TRIGGER micro_authorization_no_update BEFORE UPDATE ON micro_authorizations
BEGIN SELECT RAISE(ABORT, 'Immutable micro authorization event'); END;
--> statement-breakpoint
CREATE TRIGGER micro_authorization_no_delete BEFORE DELETE ON micro_authorizations
BEGIN SELECT RAISE(ABORT, 'Immutable micro authorization event'); END;
--> statement-breakpoint
CREATE TRIGGER micro_import_receipt_no_update BEFORE UPDATE ON micro_import_receipts
BEGIN SELECT RAISE(ABORT, 'Immutable micro import receipt'); END;
--> statement-breakpoint
CREATE TRIGGER micro_import_receipt_no_delete BEFORE DELETE ON micro_import_receipts
BEGIN SELECT RAISE(ABORT, 'Immutable micro import receipt'); END;
