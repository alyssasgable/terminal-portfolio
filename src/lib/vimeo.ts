export function getVimeoEmbedUrl(value: string): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();
    if (
      hostname !== "vimeo.com" &&
      hostname !== "player.vimeo.com" &&
      !hostname.endsWith(".vimeo.com")
    ) {
      return null;
    }

    const segments = url.pathname.split("/").filter(Boolean);
    const videoIndex = segments.findIndex((segment) => /^\d+$/.test(segment));
    if (videoIndex === -1) return null;

    const videoId = segments[videoIndex];
    const hash = url.searchParams.get("h") || segments[videoIndex + 1] || "";

    return `https://player.vimeo.com/video/${videoId}${hash ? `?h=${encodeURIComponent(hash)}` : ""}`;
  } catch {
    return null;
  }
}
