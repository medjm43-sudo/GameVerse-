import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, gamesTable, favoritesTable } from "@workspace/db";
import {
  AddFavoriteParams,
  AddFavoriteResponse,
  ListFavoritesResponse,
  RemoveFavoriteParams,
} from "@workspace/api-zod";
import { serializeGames } from "../lib/serialize";

const router: IRouter = Router();

router.get("/favorites", async (_req, res): Promise<void> => {
  const rows = await db
    .select({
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
    })
    .from(favoritesTable)
    .innerJoin(gamesTable, eq(favoritesTable.gameId, gamesTable.id));
  res.json(ListFavoritesResponse.parse(serializeGames(rows as Record<string, unknown>[])));
});

router.post("/favorites/:gameId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.gameId) ? req.params.gameId[0] : req.params.gameId;
  const params = AddFavoriteParams.safeParse({ gameId: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [game] = await db.select({ id: gamesTable.id }).from(gamesTable).where(eq(gamesTable.id, params.data.gameId));
  if (!game) {
    res.status(404).json({ error: "Game not found" });
    return;
  }
  const [fav] = await db.insert(favoritesTable)
    .values({ gameId: params.data.gameId })
    .onConflictDoNothing()
    .returning();
  res.status(201).json(AddFavoriteResponse.parse({ gameId: params.data.gameId, createdAt: fav?.createdAt ?? new Date() }));
});

router.delete("/favorites/:gameId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.gameId) ? req.params.gameId[0] : req.params.gameId;
  const params = RemoveFavoriteParams.safeParse({ gameId: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  await db.delete(favoritesTable).where(eq(favoritesTable.gameId, params.data.gameId));
  res.sendStatus(204);
});

export default router;
