import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Creative Fusion | Creative Fusion LLC",
    short_name: "Creative Fusion",
    description: "Premier branding, digital marketing, web development & media production agency in Dubai, UAE & GCC",
    start_url: "/",
    display: "standalone",
    background_color: "#0F172A",
    theme_color: "#C4D600",
    orientation: "portrait-primary",
    scope: "/",
    lang: "en",
    dir: "ltr",
    categories: ["business", "marketing", "design"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  }
}
