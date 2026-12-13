import type { Locale } from "@i18n/locales";

const es = {
    layout: {
        header: {
            nav: {
                about: "Conóceme",
                projects: "Proyectos",
                contact: "Contacto",
            },
            openMenu: "Abrir menú",
            closeMenu: "Cerrar menú",
        },
        footer: {
            copyright: `© ${new Date().getFullYear()} drlncode. Todos los derechos reservados.`,
            links: {
                github: {
                    label: "Repositorio de GitHub",
                }
            }
        },
        theme: {
            label: "Tema",
            system: "Usar el tema del sistema",
            light: "Usar el tema claro",
            dark: "Usar el tema oscuro",
        },
        language: {
            label: "Idioma",
        },
    },
    pages: {
        home: {
            title: "Portafolio | drlncode",
        },
        about: {
            title: "Conóceme | drlncode",
        },
        contact: {
            title: "Contacto | drlncode",
        },
        projects: {
            title: "Proyectos | drlncode",
        },
        project: {
            title: (name: string) => `Proyecto - ${name} | drlncode`,
            back: "Volver a proyectos",
        }
    }
};

export type UI = typeof es;

const en: UI = {
    layout: {
        header: {
            nav: {
                about: "About",
                projects: "Projects",
                contact: "Contact",
            },
            openMenu: "Open menu",
            closeMenu: "Close menu",
        },
        footer: {
            copyright: `© ${new Date().getFullYear()} drlncode. All rights reserved.`,
            links: {
                github: {
                    label: "GitHub repository",
                }
            }
        },
        theme: {
            label: "Theme",
            system: "Use system theme",
            light: "Use light theme",
            dark: "Use dark theme",
        },
        language: {
            label: "Language",
        },
    },
    pages: {
        home: {
            title: "Portfolio | drlncode",
        },
        about: {
            title: "About | drlncode",
        },
        contact: {
            title: "Contact | drlncode",
        },
        projects: {
            title: "Projects | drlncode",
        },
        project: {
            title: (name: string) => `Project - ${name} | drlncode`,
            back: "Back to projects",
        },
    },
};

export const ui: Record<Locale, UI> = { es, en };
