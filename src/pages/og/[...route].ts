// Social preview image (og:image) for every docs page, drawn at build time.
// Served at /og/<entry id>.png, used by src/components/Head.astro.
import { getCollection } from "astro:content";
import { OGImageRoute } from "astro-og-canvas";

export const prerender = true;

const entries = await getCollection("docs", ({ data }) => !data.draft);
const pages = Object.fromEntries(entries.map(({ id, data }) => [id, data]));

export const { getStaticPaths, GET } = await OGImageRoute({
  param: "route",
  pages,
  getImageOptions: (id, page: (typeof pages)[string]) => ({
    title: id === "index" ? "Daniel Pepuho" : page.title,
    description:
      id === "index"
        ? "Notes on infrastructure, cloud, and DevOps · danielcristho.site"
        : page.series
          ? `${page.series} series · danielcristho.site`
          : "danielcristho.site",
    logo: { path: "./public/logo/favicon.png", size: [80] },
    bgGradient: [[24, 26, 20]],
    border: { color: [46, 133, 85], width: 16, side: "inline-start" },
    padding: 70,
    fonts: [
      "./node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2",
    ],
    font: {
      title: {
        families: ["Atkinson Hyperlegible Next"],
        weight: "Bold",
        size: 68,
        color: [240, 240, 232],
      },
      description: {
        families: ["Atkinson Hyperlegible Next"],
        size: 34,
        color: [74, 222, 128],
      },
    },
  }),
});
