import { Router, type IRouter } from "express";
import { eq, desc } from "drizzle-orm";
import { db, gamesTable, recentlyPlayedTable } from "@workspace/db";
import {
  ListRecentlyPlayedQueryParams,
  ListRecentlyPlayedResponse,
  RecordPlayParams,
  RecordPlayResponse,
} from "@workspace/api-zod";
import { serializeRecentlyPlayed, serializeGame } from "../lib/serialize";

const router: IRouter = Router();

router.get("/recently-played", async (req, res): Promise<void> => {
  const query = ListRecentlyPlayedQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }
  const limit = query.data.limit ?? 20;

  const rows = await db
    .select({
      id: recentlyPlayedTable.id,
      gameId: recentlyPlayedTable.gameId,
      playedAt: recentlyPlayedTable.playedAt,
      game: {
        id: gamesTable.id,
        name: gamesTable.name,
        category: gamesTable.category,
        platform: gamesTable.platform,
        description: gamesTable.description,
        coverUrl: gamesTable.coverUrl,
        gameUrl: gamesTable.gameUrl,
        runtimeType: gamesTable.runtimeType,
        status: gamesTable.status,
        isFeatured: gamesTable.isFeatured,
        controls: gamesTable.controls,
        playCount: gamesTable.playCount,
        createdAt: gamesTable.createdAt,
      },
    })
    .from(recentlyPlayedTable)
    .innerJoin(gamesTable, eq(recentlyPlayedTable.gameId, gamesTable.id))
    .orderBy(desc(recentlyPlayedTable.playedAt))
    .limit(limit);

  res.json(ListRecentlyPlayedResponse.parse(rows.map(r => serializeRecentlyPlayed(r as unknown as Record<string, unknown>))));
});

router.post("/recently-played/:gameId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.gameId) ? req.params.gameId[0] : req.params.gameId;
  const params = RecordPlayParams.safeParse({ gameId: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [game] = await db.select().from(gamesTable).where(eq(gamesTable.id, params.data.gameId));
  if (!game) {
    res.status(404).json({ error: "Game not found" });
    return;
  }

  // Increment play count
  await db.update(gamesTable)
    .set({ playCount: game.playCount + 1 })
    .where(eq(gamesTable.id, params.data.gameId));

  const [entry] = await db.insert(recentlyPlayedTable)
    .values({ gameId: params.data.gameId })
    .returning();

  res.status(201).json(RecordPlayResponse.parse(serializeRecentlyPlayed({
    gameId: entry.gameId,
    playedAt: entry.playedAt,
    game: { ...game, playCount: game.playCount + 1 },
  })));
});

export default router;
