import { getLiveGithubContributions } from "../lib/githubContributions.js";

export default async function handler(req, res) {
  try {
    const url = new URL(req.url, "http://localhost");
    const year = url.searchParams.get("y") || "last";
    const localToday = url.searchParams.get("localToday") || undefined;

    const payload = await getLiveGithubContributions({ year, localToday });

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    res.statusCode = 200;
    res.end(JSON.stringify(payload));
  } catch (err) {
    res.statusCode = 502;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ error: err?.message || "Failed to fetch GitHub contributions" }));
  }
}
