import { defineConfig, envField } from "astro/config";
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
    markdown: {
        shikiConfig: {
            themes: {
                light: "github-light",
                dark: "github-dark",
            },
            defaultColor: false,
        },
    },
    env: {
        schema: {
            GITHUB_REPO_INFO_ENDPOINT: envField.string({ context: 'client', access: 'public' }),
        }
    }
});
