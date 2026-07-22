/** Serialize a DB row's Date fields to ISO strings for Zod/OpenAPI compatibility */
export function serializeGame(game: Record<string, unknown>): Record<string, unknown> {
  return {
    ...game,
    createdAt: game.createdAt instanceof Date ? game.createdAt.toISOString() : game.createdAt,
  };
}

export function serializeGames(games: Record<string, unknown>[]): Record<string, unknown>[] {
  return games.map(serializeGame);
}

export function serializeRecentlyPlayed(entry: Record<string, unknown>): Record<string, unknown> {
  return {
    ...entry,
    playedAt: entry.playedAt instanceof Date ? (entry.playedAt as Date).toISOString() : entry.playedAt,
    game: entry.game ? serializeGame(entry.game as Record<string, unknown>) : entry.game,
  };
}
