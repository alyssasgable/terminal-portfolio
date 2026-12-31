import { parse } from "yaml";

export interface Visual {
  slug: string;
  title: string;
  date: string;
  description: string;
  videoUrl: string;
}

const markdownFiles = import.meta.glob<string>(
  "../../content/visuals/*.md",
  {
    eager: true,
    query: "?raw",
    import: "default",
  }
);

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }
  return value ? String(value) : "";
}

function loadVisuals(): Visual[] {
  return Object.entries(markdownFiles)
    .map(([path, raw]) => {
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

      if (!match) {
        console.warn(`Invalid visual frontmatter: ${path}`);
        return null;
      }

      const data = parse(match[1]) || {};
      const slug = path.split("/").pop()?.replace(/\.md$/, "") || "untitled";

      return {
        slug,
        title: String(data.title || "Untitled Visual"),
        date: normalizeDate(data.date),
        description: String(data.description || ""),
        videoUrl: String(data.video_url || ""),
      };
    })
    .filter((visual): visual is Visual => visual !== null)
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime() || 0;
      const dateB = new Date(b.date).getTime() || 0;
      return dateB - dateA || a.title.localeCompare(b.title);
    });
}

export const visuals = loadVisuals();
