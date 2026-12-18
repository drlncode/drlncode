import {
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL,
    RESEND_API_KEY,
} from "astro:env/server";
import { Resend } from "resend";
import type { ContactInput } from "@server/contact/schema";

export async function sendContactMail(input: ContactInput): Promise<boolean> {
    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
        return false;
    }

    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        replyTo: input.email,
        subject: `[Portfolio mail] ${input.subject}`,
        text: [
            `Nombre: ${input.name}`,
            `Correo: ${input.email}`,
            `Asunto: ${input.subject}`,
            ``,
            input.message,
        ].join("\n"),
    });

    return !error;
}
