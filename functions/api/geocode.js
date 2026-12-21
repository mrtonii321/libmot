// Place lookup, run on the server so the lookup service sees a proper identifying request.
// Nigeria only. Returns at most 5 results. Never stores what is searched.
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function onRequestGet(context) {
  const q = (new URL(context.request.url).searchParams.get("q") || "").trim();
  if (!q || q.length > 80) return json({ error: "bad_query" }, 400);

  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&countrycodes=ng&q=" +
    encodeURIComponent(q);

  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": "LibraUnofficialDemo/1.0 (unofficial demo; contact via site owner)",
        "Accept-Language": "en",
      },
    });
    if (!r.ok) return json({ error: "lookup_failed" }, 502);
    const raw = await r.json();
    const hits = raw.map((h) => ({
      display_name: h.display_name,
      lat: Number(h.lat),
      lon: Number(h.lon),
      cc: (h.address && h.address.country_code) || "",
    }));
    return json({ hits });
  } catch (e) {
    return json({ error: "lookup_failed" }, 502);
  }
}
