import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

import tailwindcss from "@tailwindcss/vite";
import { defaultLocale, locales } from "@i18n/locales";

// https://astro.build/config
export default defineConfig({
    site: "https://drlncode.dev",
    adapter: vercel(),
    vite: {
        plugins: [tailwindcss()],
    },
    trailingSlash: "never",
    i18n: {
        defaultLocale,
        locales: [...locales],
        routing: {
            prefixDefaultLocale: true,
        },
    },
});
