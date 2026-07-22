import { Router, type IRouter } from "express";
import { eq, desc, sql } from "drizzle-orm";
import { db, gamesTable, favoritesTable } from "@workspace/db";
import {
  ListGamesQueryParams,
  ListGamesResponse,
  CreateGameBody,
  CreateGameResponse,
  ListFeaturedGamesResponse,
  GetGameParams,
  GetGameResponse,
  UpdateGameParams,
  UpdateGameBody,
  UpdateGameResponse,
  DeleteGameParams,
} from "@workspace/api-zod";
import { serializeGame, serializeGames } from "../lib/serialize";

const router: IRouter = Router();

router.get("/games", async (req, res): Promise<void> => {
  const query = ListGamesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }
  const { category, platform, featured, status, limit = 100, offset = 0 } = query.data;

  let dbQuery = db.select().from(gamesTable).$dynamic();

  if (category) {
    dbQuery = dbQuery.where(eq(gamesTable.category, category));
  }
  if (platform) {
    dbQuery = dbQuery.where(eq(gamesTable.platform, platform));
  }
  if (featured !== undefined) {
    dbQuery = dbQuery.where(eq(gamesTable.isFeatured, featured));
  }
  if (status) {
    dbQuery = dbQuery.where(eq(gamesTable.status, status));
  }

  const games = await dbQuery.orderBy(desc(gamesTable.createdAt)).limit(limit).offset(offset);
  res.json(ListGamesResponse.parse(serializeGames(games as Record<string, unknown>[])));
});

router.post("/games", async (req, res): Promise<void> => {
  const parsed = CreateGameBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [game] = await db.insert(gamesTable).values({
    ...parsed.data,
    status: parsed.data.status ?? "active",
    isFeatured: parsed.data.isFeatured ?? false,
  }).returning();
  res.status(201).json(CreateGameResponse.parse(serializeGame(game as Record<string, unknown>)));
});

router.get("/games/featured", async (_req, res): Promise<void> => {
  const games = await db.select().from(gamesTable)
    .where(eq(gamesTable.isFeatured, true))
    .orderBy(desc(gamesTable.createdAt))
    .limit(10);
  res.json(ListFeaturedGamesResponse.parse(serializeGames(games as Record<string, unknown>[])));
});

router.get("/games/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = GetGameParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [game] = await db.select().from(gamesTable).where(eq(gamesTable.id, params.data.id));
  if (!game) {
    res.status(404).json({ error: "Game not found" });
    return;
  }
  res.json(GetGameResponse.parse(serializeGame(game as Record<string, unknown>)));
});

router.patch("/games/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = UpdateGameParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateGameBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [game] = await db.update(gamesTable)
    .set(parsed.data)
    .where(eq(gamesTable.id, params.data.id))
    .returning();
  if (!game) {
    res.status(404).json({ error: "Game not found" });
    return;
  }
  res.json(UpdateGameResponse.parse(serializeGame(game as Record<string, unknown>)));
});

router.delete("/games/:id", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteGameParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [game] = await db.delete(gamesTable).where(eq(gamesTable.id, params.data.id)).returning();
  if (!game) {
    res.status(404).json({ error: "Game not found" });
    return;
  }
  res.sendStatus(204);
});

router.get("/categories", async (_req, res): Promise<void> => {
  const rows = await db.select({
    name: gamesTable.category,
    gameCount: sql<number>`count(*)::int`,
    coverUrl: sql<string | null>`max(${gamesTable.coverUrl})`,
  }).from(gamesTable).groupBy(gamesTable.category);
  res.json(rows);
});

router.get("/stats", async (_req, res): Promise<void> => {
  const [{ totalGames }] = await db.select({ totalGames: sql<number>`count(*)::int` }).from(gamesTable);
  const [{ totalPlays }] = await db.select({ totalPlays: sql<number>`coalesce(sum(play_count),0)::int` }).from(gamesTable);
  const [{ totalFavorites }] = await db.select({ totalFavorites: sql<number>`count(*)::int` }).from(favoritesTable);
  const categoryCounts = await db.select({
    category: gamesTable.category,
    count: sql<number>`count(*)::int`,
  }).from(gamesTable).groupBy(gamesTable.category);

  res.json({
    totalGames,
    totalPlays,
    totalFavorites,
    categoryCounts,
  });
});

export default router;
