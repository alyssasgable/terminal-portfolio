import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ExternalLink } from "lucide-react";
import { visuals } from "../data/visuals";

function getEmbedUrl(videoUrl: string): string | null {
  try {
    const url = new URL(videoUrl);
    const hostname = url.hostname.toLowerCase();

    if (hostname === "youtu.be" || hostname.endsWith(".youtube.com") || hostname === "youtube.com") {
      const videoId =
        hostname === "youtu.be"
          ? url.pathname.slice(1).split("/")[0]
          : url.searchParams.get("v") ||
            url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];

      return videoId && /^[\w-]{11}$/.test(videoId)
        ? `https://www.youtube.com/embed/${videoId}`
        : null;
    }

    if (hostname === "tiktok.com" || hostname.endsWith(".tiktok.com")) {
      const videoId = url.pathname.match(/\/video\/(\d+)/)?.[1];
      return videoId
        ? `https://www.tiktok.com/player/v1/${videoId}?controls=1&description=0&music_info=0`
        : null;
    }
  } catch {
    return null;
  }

  return null;
}

function Visuals() {
  const [activeIndex, setActiveIndex] = useState(0);
  const visual = visuals[activeIndex];
  const embedUrl = visual ? getEmbedUrl(visual.videoUrl) : null;

  const showPrevious = () =>
    setActiveIndex((index) => Math.max(0, index - 1));
  const showNext = () =>
    setActiveIndex((index) => Math.min(visuals.length - 1, index + 1));

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="relative h-[100dvh] min-h-[100svh] overflow-hidden bg-black font-mono text-green-300">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(34,197,94,0.12)_1px,transparent_0)] [background-size:22px_22px]" />

      {embedUrl ? (
        <iframe
          key={visual.slug}
          className="absolute inset-0 h-full w-full border-0"
          src={embedUrl}
          title={visual.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center px-8 text-center">
          <p className="max-w-md rounded-xl border border-green-900 bg-black/90 p-6 text-sm leading-7 text-green-500">
            {visual
              ? "VIDEO URL UNAVAILABLE // Add a valid TikTok or YouTube video URL in Sveltia CMS."
              : "NO VISUALS YET // Add a video in Sveltia CMS to get started."}
          </p>
        </div>
      )}

      <header className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 bg-gradient-to-b from-black/90 to-transparent px-4 pb-12 pt-[max(1rem,env(safe-area-inset-top))] sm:px-7">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-green-800/80 bg-black/70 px-4 py-2.5 text-xs tracking-widest text-green-300 transition hover:border-green-400 hover:text-green-100"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          HOME
        </Link>
        <div className="flex items-center gap-3">
          <a
            href="/admin/#/collections/visuals"
            className="inline-flex items-center gap-2 rounded-full border border-green-800/80 bg-black/70 px-4 py-2.5 text-xs tracking-widest text-green-400 transition hover:border-green-400 hover:text-green-100"
          >
            EDIT VISUALS
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <span className="hidden rounded-full border border-green-900/80 bg-black/70 px-4 py-2.5 text-xs tracking-widest text-green-600 sm:inline">
            {visuals.length
              ? `${String(activeIndex + 1).padStart(2, "0")} / ${String(visuals.length).padStart(2, "0")}`
              : "00 / 00"}
          </span>
        </div>
      </header>

      {visual && (
        <section className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-5 bg-gradient-to-t from-black/95 via-black/60 to-transparent px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-24 sm:px-8">
          <div className="min-w-0">
            <p className="text-[10px] tracking-[0.3em] text-green-600 sm:text-xs">
              VISUAL TRANSMISSION
            </p>
            <h1 className="mt-2 text-xl font-bold text-green-200 sm:text-3xl">
              {visual.title}
            </h1>
            {visual.description && (
              <p className="mt-2 max-w-xl text-xs leading-6 text-green-500 sm:text-sm">
                {visual.description}
              </p>
            )}
          </div>

          <nav
            aria-label="Visual navigation"
            className="pointer-events-auto flex shrink-0 gap-2"
          >
            <button
              type="button"
              onClick={showPrevious}
              disabled={activeIndex === 0}
              aria-label="Previous visual"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-green-800 bg-black/80 text-green-300 transition hover:border-green-400 hover:bg-green-950 disabled:cursor-not-allowed disabled:opacity-30 sm:h-14 sm:w-14"
            >
              <span className="hidden sm:block"><ArrowLeft size={20} /></span>
              <span className="sm:hidden"><ArrowUp size={20} /></span>
            </button>
            <button
              type="button"
              onClick={showNext}
              disabled={activeIndex === visuals.length - 1}
              aria-label="Next visual"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-green-800 bg-black/80 text-green-300 transition hover:border-green-400 hover:bg-green-950 disabled:cursor-not-allowed disabled:opacity-30 sm:h-14 sm:w-14"
            >
              <span className="hidden sm:block"><ArrowRight size={20} /></span>
              <span className="sm:hidden"><ArrowDown size={20} /></span>
            </button>
          </nav>
          <span className="sr-only" aria-live="polite">
            Visual {activeIndex + 1} of {visuals.length}: {visual.title}
          </span>
        </section>
      )}

      {visuals.length > 1 && (
        <div className="pointer-events-none absolute bottom-28 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 sm:bottom-32">
          {visuals.map((item, index) => (
            <span
              key={item.slug}
              className={`h-1 rounded-full transition-all ${
                index === activeIndex ? "w-7 bg-green-400" : "w-2 bg-green-900"
              }`}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Visuals;
