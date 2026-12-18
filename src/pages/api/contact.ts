import type { APIRoute } from "astro";
import {
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL,
    RESEND_API_KEY,
    TURNSTILE_SECRET_KEY,
} from "astro:env/server";
import {
    contactSchema,
    toFieldErrors,
    type FieldErrors,
} from "@server/contact/schema";
import { verifyTurnstile } from "@server/contact/turnstile";
import { sendContactMail } from "@server/contact/mail";

export const prerender = false;

interface ApiResponse {
    success: boolean;
    code: string;
    errors: FieldErrors;
}

function respond(code: string, errors: FieldErrors, status: number): Response {
    const payload: ApiResponse = { success: status < 300, code, errors };
    return new Response(JSON.stringify(payload), {
        status,
        headers: { "content-type": "application/json" },
    });
}

export const POST: APIRoute = async ({ request }) => {
    const configured =
        RESEND_API_KEY &&
        TURNSTILE_SECRET_KEY &&
        CONTACT_TO_EMAIL &&
        CONTACT_FROM_EMAIL;
    if (!configured) return respond("unavailable", {}, 503);

    let formData: FormData;
    try {
        formData = await request.formData();
    } catch {
        return respond("invalid", {}, 400);
    }

    // Honeypot: si viene lleno, éxito falso sin enviar nada.
    if (String(formData.get("website") ?? "")) {
        return respond("sent", {}, 200);
    }

    const parsed = contactSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
        return respond("invalid", toFieldErrors(parsed.error), 400);
    }

    const ip =
        request.headers.get("cf-connecting-ip") ??
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        undefined;
    const token = formData.get("cf-turnstile-response");
    const verified = await verifyTurnstile(
        typeof token === "string" ? token : null,
        ip,
        new URL(request.url).hostname,
    );
    if (!verified) return respond("verification_failed", {}, 403);

    const sent = await sendContactMail(parsed.data);
    if (!sent) return respond("send_failed", {}, 502);

    return respond("sent", {}, 200);
};
