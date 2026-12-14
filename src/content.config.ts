import { defineCollection, reference } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

const technologies = defineCollection({
    loader: file("./src/content/technologies/stack.json"),
    schema: z.object({
        name: z.string(),
        category: z.enum([
            "language",
            "library",
            "framework",
            "runtime",
            "database",
        ]),
        icon: z.string(),
        url: z.url().optional(),
    }),
});

const projects = defineCollection({
    loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
    schema: ({ image }) =>
        z.object({
            name: z.string(),
            description: z.string(),
            date: z.coerce.date().optional(),
            status: z
                .enum(["in-progress", "completed", "archived"])
                .default("completed"),
            featured: z.boolean().default(false),
            role: z.string().optional(),
            links: z
                .object({
                    repo: z.url().optional(),
                    url: z.url().optional(),
                })
                .default({}),
            technologies: z.array(reference("technologies")).default([]),
            highlights: z.array(z.string()).default([]),
            cover: z
                .object({
                    src: image(),
                    alt: z.string(),
                })
                .optional(),
        }),
});

const pages = defineCollection({
    loader: glob({ base: "./src/content/pages", pattern: "**/*.md" }),
    schema: z.object({}),
});

export const collections = { projects, technologies, pages };
