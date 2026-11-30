import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight, Flame, CalendarDays, RefreshCw } from "lucide-react";

const GITHUB_USERNAME = "Udysharma";

const LEVEL_CLASSES = [
  "bg-zinc-900 border-zinc-800/80",
  "bg-blue-950 border-blue-900/60",
  "bg-blue-800 border-blue-700/60",
  "bg-blue-600 border-blue-500/70",
  "bg-cyan-400 border-cyan-300/80",
];

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const formatDateLabel = (dateStr) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) return dateStr;
  return `${MONTH_NAMES[month - 1]} ${day}, ${year}`;
};

const GitHubContributions = () => {
  const currentYear = new Date().getFullYear();
  const yearOptions = useMemo(
    () => [
      { key: "last", label: "Last Year" },
      { key: String(currentYear), label: String(currentYear) },
      { key: String(currentYear - 1), label: String(currentYear - 1) },
      { key: String(currentYear - 2), label: String(currentYear - 2) },
    ],
    [currentYear]
  );

  const [selectedYear, setSelectedYear] = useState("last");
  const [contributions, setContributions] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retrySeed, setRetrySeed] = useState(0);
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    setHoveredDay(null);

    const fetchContributions = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${selectedYear}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const list = Array.isArray(data?.contributions) ? data.contributions : [];
        const totalKey = selectedYear === "last" ? "lastYear" : selectedYear;
        const apiTotal = data?.total?.[totalKey];
        const computedTotal =
          typeof apiTotal === "number"
            ? apiTotal
            : list.reduce((sum, item) => sum + (item.count || 0), 0);

        setContributions(list);
        setTotalCount(computedTotal);
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Failed to fetch GitHub contributions:", err);
        setError(true);
        setLoading(false);
      }
    };

    fetchContributions();
    return () => controller.abort();
  }, [selectedYear, retrySeed]);

  const { weeks, monthLabels, activeDays, longestStreak } = useMemo(() => {
    if (!contributions.length) {
      return { weeks: [], monthLabels: [], activeDays: 0, longestStreak: 0 };
    }

    let active = 0;
    let maxStreak = 0;
    let streak = 0;

    contributions.forEach((day) => {
      if (day.count > 0) {
        active += 1;
        streak += 1;
        if (streak > maxStreak) maxStreak = streak;
      } else {
        streak = 0;
      }
    });

    const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);
    const leadingEmpty = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();
    const padded = [...Array(leadingEmpty).fill(null), ...contributions];

    const groupedWeeks = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      groupedWeeks.push(slice);
    }

    const labels = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, weekIdx) => {
      const firstValid = week.find(Boolean);
      if (!firstValid) return;
      const monthIdx = Number(firstValid.date.split("-")[1]) - 1;
      if (monthIdx !== lastMonth && monthIdx >= 0 && monthIdx < 12) {
        labels.push({ weekIdx, label: MONTH_NAMES[monthIdx] });
        lastMonth = monthIdx;
      }
    });

    return {
      weeks: groupedWeeks,
      monthLabels: labels,
      activeDays: active,
      longestStreak: maxStreak,
    };
  }, [contributions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      viewport={{ once: true }}
      className="mt-8 bg-zinc-950 border border-zinc-800/80 hover:border-blue-500/50 rounded-3xl p-6 sm:p-7 transition-all duration-300 shadow-lg"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <FaGithub className="w-5 h-5 text-blue-400" />
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              GitHub Activity
            </h3>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
            >
              <span>@{GITHUB_USERNAME}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400">
            {loading
              ? "Loading live contribution data..."
              : error
              ? "Live contribution feed unavailable — showing chart fallback."
              : `${totalCount.toLocaleString()} contributions • ${activeDays} active days • ${longestStreak}-day longest streak`}
          </p>
        </div>

        {/* Year Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {yearOptions.map((opt) => {
            const isActive = selectedYear === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedYear(opt.key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-zinc-900 text-neutral-400 hover:text-white border border-zinc-800"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Heatmap Body */}
      {loading ? (
        <div className="h-36 rounded-2xl bg-zinc-900/50 border border-zinc-800/70 animate-pulse flex items-center justify-center text-xs text-neutral-500">
          Fetching live GitHub contributions...
        </div>
      ) : error ? (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-2xl bg-zinc-900/50 border border-zinc-800/80 p-4">
            <img
              src={`https://ghchart.rshah.org/2563eb/${GITHUB_USERNAME}`}
              alt={`${GITHUB_USERNAME} GitHub contribution chart`}
              loading="lazy"
              className="min-w-[680px] w-full invert hue-rotate-180 brightness-110"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Fallback chart loaded from ghchart</span>
            <button
              type="button"
              onClick={() => setRetrySeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry live feed</span>
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[720px] inline-block w-full">
              {/* Month Labels */}
              <div className="relative h-5 mb-1.5 ml-8 text-[11px] font-medium text-neutral-500">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.weekIdx}`}
                    style={{ left: `${(m.weekIdx / Math.max(weeks.length, 1)) * 100}%` }}
                    className="absolute top-0"
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              {/* Weekday Labels + Weeks Grid */}
              <div className="flex items-start gap-2">
                <div className="flex flex-col justify-between h-[96px] py-1 text-[10px] font-medium text-neutral-500 select-none w-6 shrink-0">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                <div
                  className="grid gap-[3px] flex-1"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day, dIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHoveredDay(day)}
                            onFocus={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            aria-label={`${day.count} contributions on ${formatDateLabel(day.date)}`}
                            className={`aspect-square w-full rounded-[3px] border transition-transform duration-150 hover:scale-125 focus:scale-125 focus:outline-none ${
                              LEVEL_CLASSES[Math.min(4, Math.max(0, day.level || 0))]
                            }`}
                          />
                        ) : (
                          <div key={`empty-${wIdx}-${dIdx}`} className="aspect-square w-full" />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer: Hover Readout + Legend */}
          <div className="mt-4 pt-3 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-4 text-neutral-300 min-h-[20px]">
              {hoveredDay ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-blue-300">
                  <CalendarDays className="w-3.5 h-3.5 text-blue-400" />
                  <span>
                    <strong>{hoveredDay.count}</strong>{" "}
                    {hoveredDay.count === 1 ? "contribution" : "contributions"} on{" "}
                    {formatDateLabel(hoveredDay.date)}
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-neutral-400">
                  <Flame className="w-3.5 h-3.5 text-blue-400" />
                  <span>Hover any square to inspect daily commit activity</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
              <span>Less</span>
              {LEVEL_CLASSES.map((cls, idx) => (
                <span
                  key={idx}
                  className={`w-3 h-3 rounded-[3px] border ${cls}`}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default GitHubContributions;
