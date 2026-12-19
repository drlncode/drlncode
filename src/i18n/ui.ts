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
            description:
                "Portafolio de Darlin (drlncode), desarrollador de aplicaciones de República Dominicana. Desarrollo web completo, de la arquitectura a la interfaz.",
            intro:
                "Soy Darlin (drlncode), de República Dominicana. Me dedico al desarrollo de aplicaciones web y de los servicios que las hacen funcionar.",
            readMore: "Leer más",
            featuredTitle: "Proyectos seleccionados",
            viewAllProjects: "Ver todos los proyectos",
        },
        about: {
            title: "Conóceme | drlncode",
            description:
                "Conoce a Darlin (drlncode): cómo entró al desarrollo de software en 2023, qué construye hoy y por qué busca entender cada sistema que crea.",
            heading: "Conóceme",
        },
        contact: {
            title: "Contacto | drlncode",
            description:
                "Contacta a drlncode por LinkedIn, GitHub o correo, o envíale un mensaje con el formulario de su página de contacto.",
            heading: "Contacto",
            form: {
                title: "…o escríbeme",
                name: "Nombre",
                email: "Correo",
                subject: "Asunto",
                message: "Mensaje",
                submit: "Enviar mensaje",
                sending: "Enviando…",
                success: "Mensaje enviado. Gracias por escribirme; te responderé pronto.",
                invalid: "Revisa los campos e inténtalo de nuevo.",
                verification: "La verificación anti-bot falló. Inténtalo de nuevo.",
                error: "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente a mi correo.",
                errors: {
                    name: "Escribe tu nombre (entre 2 y 100 caracteres).",
                    email: "Ingresa un correo válido.",
                    subject: "Escribe un asunto (entre 3 y 150 caracteres).",
                    message: "Escribe un mensaje de al menos 10 caracteres.",
                },
            },
        },
        projects: {
            title: "Proyectos | drlncode",
            description:
                "Proyectos de drlncode: aplicaciones web reales con React, TypeScript y Socket.IO. Abre cualquiera para ver sus detalles y tecnologías.",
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
            description:
                "Portfolio of Darlin (drlncode), application developer from the Dominican Republic. Full web development, from architecture to interface.",
            intro:
                "I'm Darlin (drlncode), from the Dominican Republic. I work in web application development and in the services that make those applications work.",
            readMore: "Read more",
            featuredTitle: "Selected projects",
            viewAllProjects: "View all projects",
        },
        about: {
            title: "About | drlncode",
            description:
                "Meet Darlin (drlncode): how he got into software development in 2023, what he builds today and why he aims to understand every system he creates.",
            heading: "About",
        },
        contact: {
            title: "Contact | drlncode",
            description:
                "Contact drlncode through LinkedIn, GitHub or email, or send him a message with the form on his contact page.",
            heading: "Contact",
            form: {
                title: "…or write to me",
                name: "Name",
                email: "Email",
                subject: "Subject",
                message: "Message",
                submit: "Send message",
                sending: "Sending…",
                success: "Message sent. Thanks for writing to me; I'll get back to you soon.",
                invalid: "Please check the fields and try again.",
                verification: "The anti-bot verification failed. Please try again.",
                error: "Your message couldn't be sent. Please try again later or email me directly.",
                errors: {
                    name: "Write your name (between 2 and 100 characters).",
                    email: "Enter a valid email address.",
                    subject: "Write a subject (between 3 and 150 characters).",
                    message: "Write a message of at least 10 characters.",
                },
            },
        },
        projects: {
            title: "Projects | drlncode",
            description:
                "drlncode's projects: real web applications built with React, TypeScript and Socket.IO. Open any of them to see its details and technologies.",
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
