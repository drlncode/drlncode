import { defineMiddleware } from "astro:middleware";
import { defaultLocale, locales, type Locale } from "@i18n/locales";

export const onRequest = defineMiddleware(async (context, next) => {
    if (context.url.pathname !== "/") {
        return next();
    }

    const cookieLocale = context.request.headers
        .get("cookie")
        ?.match(/(?:^|;\s*)locale=(es|en)(?:;|$)/)?.[1] as Locale | undefined;

    const detected = context.request.headers
        .get("accept-language")
        ?.split(",")
        .map((part) => part.split(";")[0].trim().split("-")[0].toLowerCase())
        .find((lang): lang is Locale =>
            (locales as readonly string[]).includes(lang),
        );

    const locale = cookieLocale ?? detected ?? defaultLocale;

    return context.redirect(`/${locale}`, 307);
});
