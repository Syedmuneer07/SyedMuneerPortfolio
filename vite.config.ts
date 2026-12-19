import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const url =
    env.SITE_URL ||
    env.URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + env.VERCEL_PROJECT_PRODUCTION_URL
      : "");
  const base = url ? new URL(url).origin : "";
  return {
    plugins: [
      react(),
      tailwind(),
      {
        name: "seo",
        transformIndexHtml(html) {
          return html.replaceAll("__BASE__", base);
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source:
              "User-agent: *\nAllow: /\n" +
              (base ? "Sitemap: " + base + "/sitemap.xml" : ""),
          });
          if (base)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                base +
                "/</loc></url></urlset>",
            });
        },
      },
    ],
  };
});
