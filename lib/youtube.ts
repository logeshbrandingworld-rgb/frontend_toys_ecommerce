const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);
const VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeId(url: unknown): string | null {
  if (typeof url !== "string" || !url.trim()) return null;

  let source = url.trim();
  if (/<iframe\b/i.test(source)) {
    const match = source.match(/<iframe\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1/i);
    if (!match) return null;
    source = match[2].startsWith("//") ? `https:${match[2]}` : match[2];
  }

  try {
    const parsed = new URL(source);
    const host = parsed.hostname.toLowerCase();
    let id: string | null | undefined = null;

    if (host === "youtu.be" || host === "www.youtu.be") {
      id = parsed.pathname.split("/").filter(Boolean)[0];
    } else if (YOUTUBE_HOSTS.has(host)) {
      const segments = parsed.pathname.split("/").filter(Boolean);
      if (segments[0] === "watch") id = parsed.searchParams.get("v");
      else if (["embed", "shorts", "live"].includes(segments[0])) id = segments[1];
    }

    return id && VIDEO_ID_PATTERN.test(id) ? id : null;
  } catch {
    return null;
  }
}
