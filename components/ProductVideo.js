"use client";

function getYouTubeId(url) {
  if (!url) return null;
  if (url.includes("<iframe")) {
    const src = url.match(/<iframe[^>]+src=["']([^"']+)["']/i)?.[1];
    if (src) url = src;
  }
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace("www.", "");
    if (host === "youtu.be") return parsed.pathname.slice(1).split("/")[0] || null;
    if (host.endsWith("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/") || parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2] || null;
      }
      return parsed.searchParams.get("v");
    }
  } catch {
    return null;
  }
  return null;
}

export default function ProductVideo({ product }) {
  const url = product.youtubeUrl || product.youtube || null;
  if (!url && !product.video) return null;

  const id = getYouTubeId(url);
  if (id) {
    return (
      <section className="wrap product-video" aria-label="Product video">
        <h2>Watch in Action</h2>
        <div className="product-video-frame">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title={`${product.name} YouTube video`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>
    );
  }

  if (product.video) {
    return (
      <section className="wrap product-video" aria-label="Product video">
        <h2>Watch in Action</h2>
        <div className="product-video-frame">
          <video src={product.video} controls />
        </div>
      </section>
    );
  }
  return null;
}
