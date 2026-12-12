import type { Locale } from "@i18n/locales";

const es = {
    layout: {
        nav: {
            about: "Sobre mí",
            projects: "Proyectos",
            contact: "Contacto",
        },
        footer: {
            copyright: `© ${new Date().getFullYear()} drlncode. Todos los derechos reservados.`,
        },
        theme: {
            label: "Tema",
            system: "Usar el tema del sistema",
            light: "Usar el tema claro",
            dark: "Usar el tema oscuro",
        },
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
        },
        theme: {
            label: "Theme",
            system: "Use system theme",
            light: "Use light theme",
            dark: "Use dark theme",
        },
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
