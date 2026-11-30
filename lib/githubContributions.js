const GITHUB_USERNAME = "Udysharma";

/**
 * Parse GitHub's contribution calendar HTML into sorted daily entries.
 */
export function parseContributionsHtml(html) {
  const tooltipsById = new Map();
  const tooltipRegex = /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tipMatch;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1];
    const text = tipMatch[2].trim();
    const countMatch = text.match(/^(\d[\d,]*)\s+contribution/i);
    const count = countMatch ? Number(countMatch[1].replace(/,/g, "")) : 0;
    tooltipsById.set(id, count);
  }

  const days = [];
  const tdRegex = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const date = tdMatch[1];
    const idMatch = tag.match(/\bid="([^"]+)"/);
    const levelMatch = tag.match(/\bdata-level="(\d+)"/);
    const id = idMatch ? idMatch[1] : "";
    const level = levelMatch ? Number(levelMatch[1]) : 0;
    const count = id && tooltipsById.has(id) ? tooltipsById.get(id) : 0;
    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  return days;
}

async function fetchYearDays(username, year) {
  const url = `https://github.com/users/${encodeURIComponent(username)}/contributions?from=${year}-01-01&to=${year}-12-31`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "portfolio-contributions-fetcher",
      Accept: "text/html",
    },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`GitHub returned ${res.status}`);
  }
  const html = await res.text();
  return parseContributionsHtml(html);
}

/**
 * Fetch live contribution data directly from GitHub, honoring the visitor's local date.
 */
export async function getLiveGithubContributions({ year = "last", localToday } = {}) {
  const safeToday =
    typeof localToday === "string" && /^\d{4}-\d{2}-\d{2}$/.test(localToday)
      ? localToday
      : new Date().toISOString().slice(0, 10);

  if (year === "last") {
    const endYear = Number(safeToday.slice(0, 4));
    const startYear = endYear - 1;
    const endDateObj = new Date(`${safeToday}T00:00:00Z`);
    const startDateObj = new Date(endDateObj);
    startDateObj.setUTCFullYear(startDateObj.getUTCFullYear() - 1);
    startDateObj.setUTCDate(startDateObj.getUTCDate() - startDateObj.getUTCDay());
    const startStr = startDateObj.toISOString().slice(0, 10);

    const [prevDays, currDays] = await Promise.all([
      fetchYearDays(GITHUB_USERNAME, startYear),
      fetchYearDays(GITHUB_USERNAME, endYear),
    ]);

    const mergedMap = new Map();
    [...prevDays, ...currDays].forEach((d) => mergedMap.set(d.date, d));
    const contributions = Array.from(mergedMap.values())
      .filter((d) => d.date >= startStr && d.date <= safeToday)
      .sort((a, b) => a.date.localeCompare(b.date));

    const totalCount = contributions.reduce((sum, d) => sum + d.count, 0);
    return { total: { lastYear: totalCount }, contributions };
  }

  const parsedYear = Number(year);
  if (!Number.isInteger(parsedYear) || parsedYear < 2008 || parsedYear > 2100) {
    throw new Error("Invalid year parameter");
  }

  const contributions = await fetchYearDays(GITHUB_USERNAME, parsedYear);
  const totalCount = contributions.reduce((sum, d) => sum + d.count, 0);
  return { total: { [String(parsedYear)]: totalCount }, contributions };
}
