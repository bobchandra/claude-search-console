// The tools Claude can call. Each one does its arithmetic here, so Claude gets
// finished numbers instead of raw rows to add up.

const ANALYSIS_ROWS = 50000;
const DIMENSIONS = ["query", "page", "country", "device", "date", "hour", "searchAppearance"];
const TYPES = ["web", "image", "video", "news", "discover", "googleNews"];
const OPERATORS = ["equals", "notEquals", "contains", "notContains", "includingRegex", "excludingRegex"];

// ---------- dates (Search Console days are Pacific time) ----------
const DAY = 86_400_000;
const iso = (time) => new Date(time).toISOString().slice(0, 10);
const parse = (text, name) => {
  const time = Date.parse(`${text}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(time) || iso(time) !== text) {
    throw new Error(`${name} must be a real date written as YYYY-MM-DD`);
  }
  return time;
};
const pacificToday = (now) =>
  Date.parse(`${new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(now)}T00:00:00Z`);

export function dateRange(args, now = Date.now()) {
  const days = args.days ?? 28;
  let end = args.end_date ? parse(args.end_date, "end_date") : null;
  let start = args.start_date ? parse(args.start_date, "start_date") : null;
  if (end === null) end = start !== null && args.days ? start + (days - 1) * DAY : pacificToday(now) - 3 * DAY;
  if (start === null) start = end - (days - 1) * DAY;
  if (start > end) throw new Error("start_date is after end_date");
  const length = Math.round((end - start) / DAY) + 1;
  return {
    start: iso(start), end: iso(end), days: length,
    previous: { start: iso(start - length * DAY), end: iso(start - DAY) },
  };
}

// ---------- formatting ----------
const round = (value, places) => Number(value.toFixed(places));
const pct = (value) => `${round(value * 100, 2)}%`;
const signed = (value) => (value > 0 ? `+${value}` : `${value}`);
const change = (now, before) => (before ? `${signed(round(((now - before) / before) * 100, 1))}%` : now ? "new" : "-");
const cell = (value) => String(value ?? "").replace(/[\t\r\n]+/g, " ");
const table = (header, rows) =>
  rows.length ? [header, ...rows].map((row) => row.map(cell).join("\t")).join("\n") : "No rows.";
const metrics = (row) => [row.clicks, row.impressions, pct(row.ctr), round(row.position, 1)];

// ---------- shared inputs ----------
const site = { type: "string", description: "A property, e.g. example.com. Call list_sites if unsure." };
const period = {
  days: { type: "integer", minimum: 1, maximum: 500, description: "Length of the period. Default 28." },
  start_date: { type: "string", description: "YYYY-MM-DD. Optional." },
  end_date: { type: "string", description: "YYYY-MM-DD. Default: 3 days ago, the latest day Google usually has final." },
};
const filters = {
  type: "array",
  description: "All filters must match. Country values are 3-letter codes such as usa; devices are MOBILE, DESKTOP, TABLET.",
  items: {
    type: "object",
    properties: {
      dimension: { type: "string", enum: ["query", "page", "country", "device", "searchAppearance"] },
      operator: { type: "string", enum: OPERATORS },
      expression: { type: "string" },
    },
    required: ["dimension", "expression"],
  },
};
const searchType = { type: "string", enum: TYPES, description: "Default web." };
const limit = (fallback, maximum = 1000) => ({
  type: "integer", minimum: 1, maximum, description: `Rows to return. Default ${fallback}.`,
});
const input = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });

const queryBody = (args, range, dimensions = []) => ({
  startDate: range.start,
  endDate: range.end,
  type: args.search_type || "web",
  ...(dimensions.length ? { dimensions } : {}),
  ...(args.filters?.length
    ? {
        dimensionFilterGroups: [{
          groupType: "and",
          filters: args.filters.map((filter) => ({ operator: "equals", ...filter })),
        }],
      }
    : {}),
});

const capNote = (...results) =>
  results.some((result) => result.rows.length >= ANALYSIS_ROWS)
    ? `\nNote: this analysis read the top ${ANALYSIS_ROWS} rows of a larger set.`
    : "";
const HIDDEN = "Google leaves rare queries out of query-level data, so query rows add up to less than the site total.";

// Click rate this site gets at each rounded position, used as its own benchmark.
export function ctrByPosition(rows) {
  const buckets = new Map();
  for (const row of rows) {
    const key = Math.round(row.position);
    const bucket = buckets.get(key) || { clicks: 0, impressions: 0 };
    bucket.clicks += row.clicks;
    bucket.impressions += row.impressions;
    buckets.set(key, bucket);
  }
  return (position) => {
    const bucket = buckets.get(Math.round(position));
    return bucket && bucket.impressions >= 100 ? bucket.clicks / bucket.impressions : null;
  };
}

export const TOOLS = [
  {
    name: "list_sites",
    title: "List sites",
    description: "List every Search Console property this Google account can read.",
    inputSchema: input({}),
    async run(google) {
      const list = await google.listSites();
      return table(["property", "permission"], list.map((entry) => [entry.siteUrl, entry.permissionLevel]));
    },
  },
  {
    name: "sites_overview",
    title: "Sites overview",
    description: "Clicks, impressions, click rate and position for one, several or all sites, each compared with the period before it. Start here for questions such as how are my sites doing.",
    inputSchema: input({
      sites: { type: "array", items: { type: "string" }, description: "Leave out for every site." },
      ...period, search_type: searchType,
    }),
    async run(google, args, now) {
      const range = dateRange(args, now);
      const names = args.sites?.length ? args.sites : (await google.listSites()).map((entry) => entry.siteUrl);
      const rows = [];
      const errors = [];
      const empty = { clicks: 0, impressions: 0, ctr: 0, position: 0 };
      for (const name of names) {
        try {
          const siteUrl = await google.resolveSite(name);
          const [current, before] = await Promise.all([range, range.previous].map((dates) =>
            google.query(siteUrl, queryBody(args, dates), 1)));
          const a = current.rows[0] || empty;
          const b = before.rows[0] || empty;
          rows.push([siteUrl, ...metrics(a), b.clicks, change(a.clicks, b.clicks), b.impressions, change(a.impressions, b.impressions), round(b.position, 1)]);
        } catch (error) {
          errors.push(`${name}: ${error.message}`);
        }
      }
      rows.sort((a, b) => b[1] - a[1]);
      return [
        `${range.start} to ${range.end}, compared with ${range.previous.start} to ${range.previous.end}`,
        table(["site", "clicks", "impressions", "ctr", "position", "clicks_before", "clicks_change", "impressions_before", "impressions_change", "position_before"], rows),
        ...(errors.length ? [`Could not read:\n${errors.join("\n")}`] : []),
      ].join("\n");
    },
  },
  {
    name: "search_analytics",
    title: "Search analytics",
    description: "Flexible Search Console report: clicks, impressions, click rate and position, grouped by any mix of query, page, country, device, date, hour or search appearance. Leave dimensions empty for totals.",
    inputSchema: input({
      site, ...period,
      dimensions: { type: "array", items: { type: "string", enum: DIMENSIONS } },
      filters, search_type: searchType,
      row_limit: limit(50, 5000),
      include_fresh: { type: "boolean", description: "Include the last few days, which Google may still revise. Needed for hour data." },
    }, ["site"]),
    async run(google, args, now) {
      const dimensions = args.dimensions || [];
      const range = dateRange(
        args.include_fresh && !args.end_date && !args.start_date ? { ...args, end_date: iso(pacificToday(now ?? Date.now())) } : args,
        now,
      );
      const siteUrl = await google.resolveSite(args.site);
      const wanted = args.row_limit || 50;
      const body = queryBody(args, range, dimensions);
      if (dimensions.includes("hour")) body.dataState = "hourly_all";
      else if (args.include_fresh) body.dataState = "all";
      const { rows } = await google.query(siteUrl, body, wanted);
      return [
        `${siteUrl}, ${range.start} to ${range.end}, ${args.search_type || "web"} search`,
        table([...dimensions, "clicks", "impressions", "ctr", "position"], rows.map((row) => [...(row.keys || []), ...metrics(row)])),
        ...(rows.length >= wanted && dimensions.length ? [`Showing the first ${wanted} rows; there may be more. Raise row_limit to see them.`] : []),
        ...(dimensions.includes("query") ? [HIDDEN] : []),
      ].join("\n");
    },
  },
  {
    name: "compare_periods",
    title: "Compare periods",
    description: "What gained or lost clicks or impressions compared with the period before it (or the same dates last year), by query, page, country or device. Use it to explain a traffic drop or rise.",
    inputSchema: input({
      site, ...period,
      dimension: { type: "string", enum: ["query", "page", "country", "device"], description: "Default page." },
      compare_to: { type: "string", enum: ["previous_period", "previous_year"], description: "Default previous_period." },
      sort_by: { type: "string", enum: ["clicks", "impressions"], description: "Default clicks." },
      filters, search_type: searchType, row_limit: limit(20),
    }, ["site"]),
    async run(google, args, now) {
      const range = dateRange(args, now);
      // 364 days back keeps the same weekdays.
      const before = args.compare_to === "previous_year"
        ? { start: iso(parse(range.start) - 364 * DAY), end: iso(parse(range.end) - 364 * DAY) }
        : range.previous;
      const siteUrl = await google.resolveSite(args.site);
      const dimension = args.dimension || "page";
      const metric = args.sort_by || "clicks";
      const [current, earlier] = await Promise.all([range, before].map((dates) =>
        google.query(siteUrl, queryBody(args, dates, [dimension]), ANALYSIS_ROWS)));
      const merged = new Map();
      for (const row of current.rows) merged.set(row.keys[0], { now: row });
      for (const row of earlier.rows) merged.set(row.keys[0], { ...merged.get(row.keys[0]), before: row });
      const rows = [...merged].map(([key, pair]) => ({
        key, ...pair, delta: (pair.now?.[metric] || 0) - (pair.before?.[metric] || 0),
      }));
      const show = (list) => table(
        [dimension, `${metric}_change`, "clicks", "clicks_before", "impressions", "impressions_before", "position", "position_before"],
        list.slice(0, args.row_limit || 20).map((row) => [
          row.key, signed(row.delta), row.now?.clicks || 0, row.before?.clicks || 0,
          row.now?.impressions || 0, row.before?.impressions || 0,
          row.now ? round(row.now.position, 1) : "-", row.before ? round(row.before.position, 1) : "-",
        ]),
      );
      return `${siteUrl}, ${range.start} to ${range.end}, compared with ${before.start} to ${before.end}\n\n` +
        `Biggest losses\n${show(rows.filter((row) => row.delta < 0).sort((a, b) => a.delta - b.delta))}\n\n` +
        `Biggest gains\n${show(rows.filter((row) => row.delta > 0).sort((a, b) => b.delta - a.delta))}` +
        `${dimension === "query" ? `\n${HIDDEN}` : ""}${capNote(current, earlier)}`;
    },
  },
  {
    name: "find_opportunities",
    title: "Find opportunities",
    description: "Two lists: queries ranking just below the top results (positions 4 to 20 by default), and queries that get far fewer clicks than this site normally gets at that position, which often points to a weak title or snippet.",
    inputSchema: input({
      site, ...period,
      min_impressions: { type: "integer", minimum: 1, description: "Ignore queries with fewer impressions. Default 50." },
      min_position: { type: "number", description: "Default 4." },
      max_position: { type: "number", description: "Default 20." },
      filters, search_type: searchType, row_limit: limit(20),
    }, ["site"]),
    async run(google, args, now) {
      const range = dateRange(args, now);
      const siteUrl = await google.resolveSite(args.site);
      const result = await google.query(siteUrl, queryBody(args, range, ["query", "page"]), ANALYSIS_ROWS);
      const usualCtr = ctrByPosition(result.rows);
      const top = args.row_limit || 20;
      const rows = result.rows.filter((row) => row.impressions >= (args.min_impressions || 50));
      const near = rows
        .filter((row) => row.position >= (args.min_position ?? 4) && row.position <= (args.max_position ?? 20))
        .sort((a, b) => b.impressions - a.impressions).slice(0, top);
      const weak = rows
        .map((row) => ({ ...row, usual: usualCtr(row.position) }))
        .filter((row) => row.position <= 10 && row.usual && row.ctr < row.usual / 2)
        .map((row) => ({ ...row, missed: Math.round(row.impressions * row.usual - row.clicks) }))
        .filter((row) => row.missed >= 1)
        .sort((a, b) => b.missed - a.missed).slice(0, top);
      return `${siteUrl}, ${range.start} to ${range.end}\n\n` +
        `Close to the top results\n${table(["query", "page", "clicks", "impressions", "ctr", "position"], near.map((row) => [...row.keys, ...metrics(row)]))}\n\n` +
        `Fewer clicks than usual for the position\n${table(["query", "page", "clicks", "impressions", "ctr", "position", "usual_ctr_here", "missed_clicks_estimate"], weak.map((row) => [...row.keys, ...metrics(row), pct(row.usual), row.missed]))}\n` +
        `usual_ctr_here is this site's own average at that position. ${HIDDEN}${capNote(result)}`;
    },
  },
  {
    name: "find_competing_pages",
    title: "Find competing pages",
    description: "Queries where two or more of the site's own pages each get a real share of impressions (keyword cannibalization).",
    inputSchema: input({
      site, ...period,
      min_impressions: { type: "integer", minimum: 1, description: "Total impressions a query needs. Default 50." },
      min_share: { type: "number", minimum: 0, maximum: 1, description: "Share of impressions a page needs to count. Default 0.1." },
      filters, search_type: searchType, row_limit: limit(15),
    }, ["site"]),
    async run(google, args, now) {
      const range = dateRange(args, now);
      const siteUrl = await google.resolveSite(args.site);
      const result = await google.query(siteUrl, queryBody(args, range, ["query", "page"]), ANALYSIS_ROWS);
      const groups = new Map();
      for (const row of result.rows) {
        const group = groups.get(row.keys[0]) || { query: row.keys[0], total: 0, pages: [] };
        group.total += row.impressions;
        group.pages.push(row);
        groups.set(row.keys[0], group);
      }
      const rows = [...groups.values()]
        .filter((group) => group.total >= (args.min_impressions || 50))
        .map((group) => ({ ...group, pages: group.pages.filter((row) => row.impressions / group.total >= (args.min_share ?? 0.1)) }))
        .filter((group) => group.pages.length > 1)
        .sort((a, b) => b.total - a.total).slice(0, args.row_limit || 15)
        .flatMap((group) => group.pages.sort((a, b) => b.impressions - a.impressions)
          .map((row) => [group.query, row.keys[1], pct(row.impressions / group.total), ...metrics(row)]));
      return `${siteUrl}, ${range.start} to ${range.end}\n` +
        `${table(["query", "page", "share_of_impressions", "clicks", "impressions", "ctr", "position"], rows)}\n` +
        `Several pages on one query is not always a problem, for example on brand searches.${capNote(result)}`;
    },
  },
  {
    name: "inspect_url",
    title: "Inspect URL",
    description: "Google's index status for up to 10 URLs: whether each is indexed, why not, last crawl and the canonical Google chose. Google allows 2,000 a day per property.",
    inputSchema: input({
      site,
      urls: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 10 },
    }, ["site", "urls"]),
    async run(google, args) {
      const siteUrl = await google.resolveSite(args.site);
      const blocks = await Promise.all(args.urls.map(async (url) => {
        try {
          const result = await google.inspect(siteUrl, url);
          const index = result.indexStatusResult || {};
          return [
            url,
            `verdict: ${index.verdict || "unknown"}`,
            `coverage: ${index.coverageState || "unknown"}`,
            `last crawl: ${index.lastCrawlTime || "never"}`,
            `crawl result: ${index.pageFetchState || "unknown"}`,
            `robots.txt: ${index.robotsTxtState || "unknown"}`,
            `indexing allowed: ${index.indexingState || "unknown"}`,
            `google canonical: ${index.googleCanonical || "none"}`,
            `your canonical: ${index.userCanonical || "none"}`,
            `sitemaps: ${index.sitemap?.join(", ") || "none"}`,
            `rich results: ${result.richResultsResult?.verdict || "none found"}`,
          ].join("\n");
        } catch (error) {
          return `${url}\nerror: ${error.message}`;
        }
      }));
      return blocks.join("\n\n");
    },
  },
  {
    name: "list_sitemaps",
    title: "List sitemaps",
    description: "Sitemaps submitted for a site, with submitted URL counts, errors, warnings and when Google last read them.",
    inputSchema: input({ site }, ["site"]),
    async run(google, args) {
      const siteUrl = await google.resolveSite(args.site);
      const list = await google.listSitemaps(siteUrl);
      return `${siteUrl}\n${table(
        ["sitemap", "submitted_urls", "errors", "warnings", "last_read", "pending"],
        list.map((map) => [
          map.path, (map.contents || []).reduce((sum, part) => sum + Number(part.submitted || 0), 0),
          map.errors || 0, map.warnings || 0, map.lastDownloaded || "never", map.isPending ? "yes" : "no",
        ]),
      )}`;
    },
  },
];

function check(schema, value, name) {
  if (schema.type === "array") {
    if (!Array.isArray(value)) throw new Error(`${name} must be a list`);
    if (value.length > (schema.maxItems ?? Infinity) || value.length < (schema.minItems ?? 0)) throw new Error(`${name} must have ${schema.minItems ?? 0} to ${schema.maxItems} items`);
    value.forEach((item, index) => check(schema.items, item, `${name}[${index}]`));
  } else if (schema.type === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${name} must be an object`);
    for (const key of schema.required || []) if (value[key] === undefined) throw new Error(`${key} is required`);
    for (const [key, item] of Object.entries(value)) {
      if (!Object.hasOwn(schema.properties, key)) throw new Error(`Unknown input: ${key}`);
      check(schema.properties[key], item, key);
    }
  } else if (schema.type === "integer" || schema.type === "number") {
    if (typeof value !== "number" || !Number.isFinite(value) || (schema.type === "integer" && !Number.isInteger(value))) throw new Error(`${name} must be a ${schema.type}`);
    if (value < (schema.minimum ?? -Infinity) || value > (schema.maximum ?? Infinity)) throw new Error(`${name} is out of range`);
  } else if (typeof value !== schema.type) {
    throw new Error(`${name} must be a ${schema.type}`);
  }
  if (schema.enum && !schema.enum.includes(value)) throw new Error(`${name} must be one of: ${schema.enum.join(", ")}`);
}

export async function callTool(google, name, args = {}, now) {
  const tool = TOOLS.find((entry) => entry.name === name);
  if (!tool) throw new Error(`Unknown tool: ${name}`);
  check(tool.inputSchema, args, "arguments");
  return tool.run(google, args, now);
}
