// Saves votes, suggestions, unresolved place names and main menu taps (feature name only) to Supabase.
// Stores no names, phone numbers, ticket IDs or exact coordinates.
// Needs two Cloudflare Pages environment variables: SUPABASE_URL and SUPABASE_SERVICE_KEY.

// Only these are saved. Page views count only on load; route answers are counted by answer, never by place name.
const KINDS = ["vote", "suggest", "unresolved", "tap", "pageview", "route"];
const FEATURES = /^[a-z0-9_ ]{0,40}$/i;

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const cardLike = (s) => /(\d[ -]?){12,}/.test(s) || /\b(pin|otp|cvv)\b/i.test(s);

export async function onRequestPost(context) {
  let body;
  try {
    body = await context.request.json();
  } catch (e) {
    return json({ ok: false }, 400);
  }

  const kind = String(body.kind || "");
  if (!KINDS.includes(kind)) return json({ ok: false }, 400);

  const session = String(body.session || "").slice(0, 64);
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(session)) return json({ ok: false }, 400);

  const feature = body.feature == null ? null : String(body.feature).slice(0, 40);
  if (feature !== null && !FEATURES.test(feature)) return json({ ok: false }, 400);

  const answer = body.answer == null ? null : String(body.answer).slice(0, 40);

  let text = body.text == null ? null : String(body.text).replace(/\d/g, "").slice(0, 140);
  if (text && cardLike(text)) text = null; // never store card or PIN-like input
  if (kind === "suggest" && !text) return json({ ok: false }, 400);

  const row = { kind, feature, answer, text_value: text, session_id: session };

  const url = context.env.SUPABASE_URL;
  const key = context.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return json({ ok: false, error: "not_configured" }, 500);

  try {
    const r = await fetch(url.replace(/\/$/, "") + "/rest/v1/events", {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
    if (!r.ok) return json({ ok: false }, 502);
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false }, 502);
  }
}
