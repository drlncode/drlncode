import { z } from "astro/zod";

const singleLine = (min: number, max: number) =>
    z
        .string()
        .transform((value) => value.replace(/[\r\n]+/g, " ").trim())
        .pipe(z.string().min(min).max(max));

export const contactSchema = z.object({
    name: singleLine(2, 100),
    email: z.string().trim().max(254).pipe(z.email()),
    subject: singleLine(3, 150),
    message: z.string().trim().min(10).max(5000),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type FieldErrors = Record<string, string[]>;

interface ValidationIssue {
    code: string;
    path: readonly PropertyKey[];
}

const ISSUE_CODES: Record<string, string> = {
    too_small: "too_short",
    too_big: "too_long",
};

function toErrorCode(field: string, issueCode: string): string {
    return (
        ISSUE_CODES[issueCode] ??
        (field === "email" ? "invalid_email" : "invalid")
    );
}

export function toFieldErrors(error: {
    issues: readonly ValidationIssue[];
}): FieldErrors {
    const fieldErrors: FieldErrors = {};

    for (const issue of error.issues) {
        const field = String(issue.path[0] ?? "form");
        const code = toErrorCode(field, issue.code);
        const codes = fieldErrors[field] ?? [];

        if (!codes.includes(code)) codes.push(code);
        fieldErrors[field] = codes;
    }

    return fieldErrors;
}
