import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, "../public/data/activity.json");

const LETTERBOXD_HANDLE = "vishal_e_s";
const LETTERBOXD_URL = `https://letterboxd.com/${LETTERBOXD_HANDLE}/`;
const LETTERBOXD_RSS = `${LETTERBOXD_URL}rss/`;

const STRAVA_ATHLETE_ID = "117506454";
const STRAVA_URL = `https://www.strava.com/athletes/${STRAVA_ATHLETE_ID}`;

const UA = "Mozilla/5.0 (compatible; VishalPortfolioSync/1.0)";

const decodeXml = (str = "") =>
  str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(parseInt(num, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

const extractTag = (block, tag) => {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(re);
  return match ? decodeXml(match[1]) : "";
};

const formatDuration = (seconds) => {
  if (!seconds || Number.isNaN(seconds)) return "—";
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, "0")}m`;
  return `${mins}m ${String(secs).padStart(2, "0")}s`;
};

const formatPaceOrSpeed = (sportType, distanceM, movingSec) => {
  if (!distanceM || !movingSec) return "—";
  const km = distanceM / 1000;
  const type = String(sportType || "").toLowerCase();
  if (type.includes("ride") || type.includes("bike") || type.includes("cycle")) {
    const kmh = km / (movingSec / 3600);
    return `${kmh.toFixed(1)} km/h`;
  }
  const secPerKm = movingSec / km;
  const m = Math.floor(secPerKm / 60);
  const s = Math.round(secPerKm % 60);
  return `${m}:${String(s).padStart(2, "0")} /km`;
};

async function syncLetterboxd() {
  const res = await fetch(LETTERBOXD_RSS, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    throw new Error(`Letterboxd RSS failed: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

  const films = itemMatches.map((item) => {
    const rawTitle = extractTag(item, "letterboxd:filmTitle") || extractTag(item, "title");
    const yearStr = extractTag(item, "letterboxd:filmYear");
    const ratingStr = extractTag(item, "letterboxd:memberRating");
    const watchedDate = extractTag(item, "letterboxd:watchedDate");
    const rewatch = extractTag(item, "letterboxd:rewatch").toLowerCase() === "yes";
    const liked = extractTag(item, "letterboxd:memberLike").toLowerCase() === "yes";
    const link = extractTag(item, "link");
    const pubDate = extractTag(item, "pubDate");
    const description = extractTag(item, "description");

    const posterMatch = description.match(/<img[^>]+src="([^"]+)"/i);
    const poster = posterMatch ? decodeXml(posterMatch[1]) : null;

    // Strip poster & auto "Watched on ..." paragraph to retain any real review text
    const textOnly = description
      .replace(/<p>\s*<img[^>]*>\s*<\/p>/gi, "")
      .replace(/<p>\s*Watched on [^<]+<\/p>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return {
      title: rawTitle,
      year: yearStr ? Number(yearStr) : null,
      rating: ratingStr ? Number(ratingStr) : null,
      watchedDate: watchedDate || null,
      rewatch,
      liked,
      poster,
      review: textOnly || null,
      link,
      pubDate: pubDate || null,
    };
  });

  // Sort most recently watched first (falling back to pubDate)
  films.sort((a, b) => {
    const da = new Date(a.watchedDate || a.pubDate || 0).getTime();
    const db = new Date(b.watchedDate || b.pubDate || 0).getTime();
    return db - da;
  });

  const rated = films.filter((f) => typeof f.rating === "number" && !Number.isNaN(f.rating));
  const avgRating = rated.length
    ? Number((rated.reduce((sum, f) => sum + f.rating, 0) / rated.length).toFixed(2))
    : null;
  const fiveStarCount = rated.filter((f) => f.rating >= 5).length;

  return {
    handle: LETTERBOXD_HANDLE,
    profileUrl: LETTERBOXD_URL,
    source: "rss",
    stats: {
      totalLogged: films.length,
      avgRating,
      fiveStarCount,
      latestWatch: films[0]?.watchedDate || null,
    },
    films,
  };
}

async function syncStravaViaApi() {
  const clientId = process.env.STRAVA_CLIENT_ID;
  const clientSecret = process.env.STRAVA_CLIENT_SECRET;
  const refreshToken = process.env.STRAVA_REFRESH_TOKEN;

  const tokenRes = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
  });
  if (!tokenRes.ok) {
    throw new Error(`Strava OAuth refresh failed: HTTP ${tokenRes.status}`);
  }
  const { access_token: token } = await tokenRes.json();
  const auth = { Authorization: `Bearer ${token}` };

  const [athRes, statsRes, actsRes] = await Promise.all([
    fetch("https://www.strava.com/api/v3/athlete", { headers: auth }),
    fetch(`https://www.strava.com/api/v3/athletes/${STRAVA_ATHLETE_ID}/stats`, { headers: auth }),
    fetch("https://www.strava.com/api/v3/athlete/activities?per_page=10", { headers: auth }),
  ]);

  if (!athRes.ok || !actsRes.ok) {
    throw new Error(`Strava API fetch failed: athlete=${athRes.status}, activities=${actsRes.status}`);
  }

  const ath = await athRes.json();
  const rawStats = statsRes.ok ? await statsRes.json() : {};
  const rawActs = await actsRes.json();

  const activities = (Array.isArray(rawActs) ? rawActs : []).map((a) => ({
    id: String(a.id),
    name: a.name,
    sportType: a.sport_type || a.type || "Workout",
    distanceKm: a.distance ? Number((a.distance / 1000).toFixed(2)) : 0,
    movingTimeSec: a.moving_time || 0,
    durationFormatted: formatDuration(a.moving_time || 0),
    elevationM: a.total_elevation_gain ? Math.round(a.total_elevation_gain) : 0,
    date: (a.start_date_local || a.start_date || "").slice(0, 10) || null,
    paceOrSpeed: formatPaceOrSpeed(a.sport_type || a.type, a.distance, a.moving_time),
    kudos: a.kudos_count || 0,
    url: `https://www.strava.com/activities/${a.id}`,
  }));

  const ytdRun = rawStats.ytd_run_totals || {};
  const ytdRide = rawStats.ytd_ride_totals || {};
  const allRun = rawStats.all_run_totals || {};
  const allRide = rawStats.all_ride_totals || {};

  return {
    athleteId: STRAVA_ATHLETE_ID,
    profileUrl: STRAVA_URL,
    source: "api",
    athlete: {
      id: String(ath.id || STRAVA_ATHLETE_ID),
      name: [ath.firstname, ath.lastname].filter(Boolean).join(" ") || "VISHAL E",
      visibility: "Authorized",
      avatar: ath.profile || null,
      location: [ath.city, ath.country].filter(Boolean).join(", ") || null,
    },
    stats: {
      ytdRuns: ytdRun.count || 0,
      ytdDistanceKm: Number(((ytdRun.distance || 0) / 1000).toFixed(1)),
      ytdRides: ytdRide.count || 0,
      ytdRideKm: Number(((ytdRide.distance || 0) / 1000).toFixed(1)),
      allTimeRuns: allRun.count || 0,
      allTimeDistanceKm: Number((((allRun.distance || 0) + (allRide.distance || 0)) / 1000).toFixed(1)),
      allTimeElevationM: Math.round((allRun.elevation_gain || 0) + (allRide.elevation_gain || 0)),
    },
    activities,
  };
}

async function syncStravaPublic() {
  const res = await fetch(STRAVA_URL, { headers: { "User-Agent": UA } });
  if (!res.ok) {
    throw new Error(`Strava profile fetch failed: HTTP ${res.status}`);
  }
  const html = await res.text();
  const nextMatch = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/i);

  let athlete = {
    id: STRAVA_ATHLETE_ID,
    name: "VISHAL E",
    visibility: "Unknown",
    avatar: null,
    location: null,
  };
  let activities = [];
  let stats = null;

  if (nextMatch) {
    try {
      const nextData = JSON.parse(nextMatch[1]);
      const pp = nextData?.props?.pageProps || {};
      const ath = pp.athlete || {};
      athlete = {
        id: String(ath.id || STRAVA_ATHLETE_ID),
        name: [ath.firstName, ath.lastName].filter(Boolean).join(" ") || "VISHAL E",
        visibility: ath.profileVisibilitySetting || "Unknown",
        avatar: ath.hasDefaultProfileImage ? null : ath.profileImageUrl || null,
        location: ath.location || null,
      };

      const rawList = pp.athleteData?.recentActivities || pp.recentActivities || [];
      if (Array.isArray(rawList) && rawList.length > 0) {
        activities = rawList.slice(0, 10).map((a) => ({
          id: String(a.id || a.activityId || ""),
          name: a.name || "Activity",
          sportType: a.type || a.sportType || "Run",
          distanceKm: a.distance ? Number((a.distance / 1000).toFixed(2)) : 0,
          movingTimeSec: a.movingTime || a.moving_time || 0,
          durationFormatted: formatDuration(a.movingTime || a.moving_time || 0),
          elevationM: Math.round(a.elevationGain || a.total_elevation_gain || 0),
          date: a.startDateLocal ? String(a.startDateLocal).slice(0, 10) : null,
          paceOrSpeed: formatPaceOrSpeed(a.type || a.sportType, a.distance, a.movingTime || a.moving_time),
          kudos: a.kudosCount || 0,
          url: a.id ? `https://www.strava.com/activities/${a.id}` : STRAVA_URL,
        }));
      }
    } catch (err) {
      console.warn("Could not parse Strava __NEXT_DATA__:", err.message);
    }
  }

  return {
    athleteId: STRAVA_ATHLETE_ID,
    profileUrl: STRAVA_URL,
    source: activities.length > 0 ? "public" : "profile_only",
    athlete,
    stats,
    activities,
  };
}

async function main() {
  const letterboxd = await syncLetterboxd();

  const hasStravaOAuth =
    Boolean(process.env.STRAVA_CLIENT_ID) &&
    Boolean(process.env.STRAVA_CLIENT_SECRET) &&
    Boolean(process.env.STRAVA_REFRESH_TOKEN);

  let strava;
  if (hasStravaOAuth) {
    try {
      strava = await syncStravaViaApi();
    } catch (err) {
      console.warn("Strava API sync failed, falling back to public profile:", err.message);
      strava = await syncStravaPublic();
    }
  } else {
    strava = await syncStravaPublic();
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    letterboxd,
    strava,
  };

  await mkdir(path.dirname(OUT_PATH), { recursive: true });
  await writeFile(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");

  console.log(
    `Synced activity.json — Letterboxd: ${letterboxd.films.length} films | Strava: ${strava.source} (${strava.activities.length} activities, visibility=${strava.athlete.visibility})`
  );
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
