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
            heading: "Conóceme",
        },
        contact: {
            title: "Contacto | drlncode",
            heading: "Contacto",
        },
        projects: {
            title: "Proyectos | drlncode",
            heading: "Proyectos",
            live: "Abrir",
            repository: "Repositorio",
            private: "Privado",
        },
        project: {
            title: (name: string) => `Proyecto - ${name} | drlncode`,
            back: "Volver a proyectos",
            statuses: {
                "in-progress": "en curso",
                completed: "terminado",
                archived: "archivado",
            },
        },
        notFound: {
            title: "404 | drlncode",
            description: "Página no encontrada",
            message: "Página no encontrada.",
            hint: "Puede que el enlace esté roto o que la página se haya movido.",
            explore: "O explora el sitio:",
            backHome: "Volver al inicio",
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
            heading: "About",
        },
        contact: {
            title: "Contact | drlncode",
            heading: "Contact",
        },
        projects: {
            title: "Projects | drlncode",
            heading: "Projects",
            live: "Open",
            repository: "Repository",
            private: "Private",
        },
        project: {
            title: (name: string) => `Project - ${name} | drlncode`,
            back: "Back to projects",
            statuses: {
                "in-progress": "in progress",
                completed: "completed",
                archived: "archived",
            },
        },
        notFound: {
            title: "404 | drlncode",
            description: "Page not found",
            message: "Page not found.",
            hint: "The link may be broken, or the page may have moved.",
            explore: "Or explore the site:",
            backHome: "Back to home",
        },
    },
};

export const ui: Record<Locale, UI> = { es, en };
