import { pgTable, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { gamesTable } from "./games";

export const recentlyPlayedTable = pgTable("recently_played", {
  id: serial("id").primaryKey(),
  gameId: integer("game_id").notNull().references(() => gamesTable.id, { onDelete: "cascade" }),
  playedAt: timestamp("played_at", { withTimezone: true }).notNull().defaultNow(),
});

export type RecentlyPlayed = typeof recentlyPlayedTable.$inferSelect;
