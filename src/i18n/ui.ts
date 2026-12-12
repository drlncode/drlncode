export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

const es = {
    nav: {
        home: "Inicio",
        projects: "Proyectos",
    },
    project: {
        highlights: "Logros técnicos",
        back: "Volver a proyectos",
    },
};

export type UI = typeof es;

const en: UI = {
    nav: {
        home: "Home",
        projects: "Projects",
    },
    project: {
        highlights: "Technical highlights",
        back: "Back to projects",
    },
};

export const ui: Record<Locale, UI> = { es, en };
