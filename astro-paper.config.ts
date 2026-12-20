import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://matthew-robertson.github.io",
    title: "Lotta Art Out There",
    description: "A personal site that's a little more personal",
    author: "Matthemagician",
    profile: "https://mattrobertson.ca",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "America/Toronto",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 10,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
      url: "",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [],
});
