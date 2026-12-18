import { TURNSTILE_SECRET_KEY } from "astro:env/server";

interface TurnstileResult {
    success?: boolean;
    hostname?: string;
    action?: string;
    metadata?: {
        result_with_testing_key?: boolean;
    };
}

export async function verifyTurnstile(
    token: string | null,
    ip: string | undefined,
    expectedHostname: string,
): Promise<boolean> {
    if (!token || !TURNSTILE_SECRET_KEY) return false;

    const body = new FormData();
    body.set("secret", TURNSTILE_SECRET_KEY);
    body.set("response", token);
    if (ip) body.set("remoteip", ip);

    try {
        const response = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            { method: "POST", body, signal: AbortSignal.timeout(10_000) },
        );
        if (!response.ok) return false;

        const data = (await response.json()) as TurnstileResult;
        // Las claves de prueba de Cloudflare responden hostname "example.com";
        // cuando se usa una, los chequeos de hostname/action no aplican.
        const isTestingKey = data.metadata?.result_with_testing_key === true;
        return (
            data.success === true &&
            (isTestingKey ||
                !data.hostname ||
                data.hostname === expectedHostname) &&
            (isTestingKey || !data.action || data.action === "contact")
        );
    } catch {
        return false;
    }
}
