import { pgTable, integer, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { gamesTable } from "./games";

export const favoritesTable = pgTable("favorites", {
  gameId: integer("game_id").notNull().references(() => gamesTable.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.gameId] })]);

export type Favorite = typeof favoritesTable.$inferSelect;
