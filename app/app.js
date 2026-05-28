import { Router } from "express";
import { db } from "@workspace/db";
import { tokensTable, whaleWalletsTable, kolMentionsTable, rugAlertsTable } from "@workspace/db/schema";
import { eq, desc, sql, gte, and } from "drizzle-orm";
import { GetRugAlertsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/dashboard/summary", async (req, res) => {
  try {
    const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const [totalCount] = await db.select({ count: sql<number>`count(*)::int` }).from(tokensTable);
    const [newCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(tokensTable)
      .where(gte(tokensTable.createdAt, since24h));
    const [activeWhales] = await db.select({ count: sql<number>`count(*)::int` }).from(whaleWalletsTable);
    const [kolCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(kolMentionsTable)
      .where(gte(kolMentionsTable.timestamp, since24h));
    const [rugCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(rugAlertsTable)
      .where(eq(rugAlertsTable.isActive, true));
    const [trustedDevCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(tokensTable)
      .where(and(eq(tokensTable.deployerReputation, "trusted"), gte(tokensTable.createdAt, since24h)));
    const [volResult] = await db
      .select({ total: sql<number>`coalesce(sum(${tokensTable.volume24h}), 0)::float` })
      .from(tokensTable);
    const [moonResult] = await db
      .select({ avg: sql<number>`coalesce(avg(${tokensTable.moonScore}), 0)::int` })
      .from(tokensTable);

    res.json({
      totalTokensTracked: totalCount?.count ?? 0,
      newTokens24h: newCount?.count ?? 0,
      activeWhales: activeWhales?.count ?? 0,
      kolMentions24h: kolCount?.count ?? 0,
      rugAlertsActive: rugCount?.count ?? 0,
      trustedDevLaunches24h: trustedDevCount?.count ?? 0,
      totalVolume24h: volResult?.total ?? 0,
      avgMoonScore: moonResult?.avg ?? 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch dashboard summary" });
  }
});

router.get("/dashboard/rug-alerts", async (req, res) => {
  try {
    const params = GetRugAlertsQueryParams.safeParse(req.query);
    const limit = params.success ? (params.data.limit ?? 20) : 20;

    const alerts = await db
      .select()
      .from(rugAlertsTable)
      .where(eq(rugAlertsTable.isActive, true))
      .orderBy(desc(rugAlertsTable.rugScore), desc(rugAlertsTable.detectedAt))
      .limit(limit);

    res.json(
      alerts.map((a) => ({
        id: a.id,
        tokenAddress: a.tokenAddress,
        tokenName: a.tokenName,
        tokenSymbol: a.tokenSymbol,
        rugScore: a.rugScore,
        confidence: a.confidence,
        reasons: a.reasons,
        detectedAt: a.detectedAt.toISOString(),
        severity: a.severity,
      }))
    );
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch rug alerts" });
  }
});

router.get("/dashboard/heatmap", async (req, res) => {
  try {
    const tokens = await db
      .select()
      .from(tokensTable)
      .orderBy(desc(tokensTable.marketCap))
      .limit(50);

    res.json(
      tokens.map((t) => ({
        address: t.address,
        name: t.name,
        symbol: t.symbol,
        marketCap: Number(t.marketCap),
        priceChange24h: Number(t.priceChange24h),
        volume24h: Number(t.volume24h),
        classification: t.classification,
        logoUrl: t.logoUrl,
      }))
    );
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch heatmap data" });
  }
});

export default router;
