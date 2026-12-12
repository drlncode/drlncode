export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

const es = {
    layout: {
        nav: {
            about: "Sobre mí",
            projects: "Proyectos",
            contact: "Contacto",
        },
        footer: {
            copyright: `© ${new Date().getFullYear()} drlncode. Todos los derechos reservados.`,
        }
    },
    projects: {
        title: "drlncode - Proyectos",
    },
    project: {
        highlights: "Logros técnicos",
        back: "Volver a proyectos",
    },
};

export type UI = typeof es;

const en: UI = {
    layout: {
        nav: {
            about: "About me",
            projects: "Projects",
            contact: "Contact",
        },
        footer: {
            copyright: `© ${new Date().getFullYear()} drlncode. All rights reserved.`,
        }
    },
    projects: {
        title: "drlncode - Projects",
    },
    project: {
        highlights: "Technical highlights",
        back: "Back to projects",
    },
};

export const ui: Record<Locale, UI> = { es, en };
