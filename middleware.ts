export const config = {
    matcher: "/",
};

const SUPPORTED = ["es", "en"] as const;
type Locale = (typeof SUPPORTED)[number];

export default function middleware(request: Request) {
    const cookieLocale = request.headers
        .get("cookie")
        ?.match(/(?:^|;\s*)locale=(es|en)(?:;|$)/)?.[1] as Locale | undefined;

    const detected = request.headers
        .get("accept-language")
        ?.split(",")
        .map((part) => part.split(";")[0].trim().split("-")[0].toLowerCase())
        .find((lang): lang is Locale =>
            (SUPPORTED as readonly string[]).includes(lang),
        );

    const locale = cookieLocale ?? detected ?? "es";

    return Response.redirect(new URL(`/${locale}`, request.url), 307);
}
