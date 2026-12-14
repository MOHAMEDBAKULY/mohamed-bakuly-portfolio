"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { contactLimits, contactSchema, type ContactInput } from "@/lib/contact";

type FormStatus = "idle" | "loading" | "success" | "error";

const FRIENDLY_SERVER_ERROR =
  "Something went wrong. Please email me directly.";

const FIELD_ORDER = [
  "name",
  "email",
  "organisation",
  "message",
] as const satisfies readonly (keyof ContactInput)[];

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setFocus,
    formState: { errors },
  } = useForm<ContactInput>({
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      message: "",
    },
  });

  const errorSummary = useMemo(() => {
    const messages = FIELD_ORDER.flatMap((field) => {
      const message = errors[field]?.message;
      return message ? [`${field}: ${message}`] : [];
    });
    if (messages.length === 0) return "";
    const count = messages.length;
    return `${count} ${count === 1 ? "error" : "errors"} in the form. ${messages.join(". ")}`;
  }, [errors]);

  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
    }
  }, [status]);

  async function onSubmit(values: ContactInput) {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      let firstInvalid: (typeof FIELD_ORDER)[number] | null = null;

      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field !== "string") continue;
        if (!FIELD_ORDER.includes(field as (typeof FIELD_ORDER)[number])) continue;

        const key = field as (typeof FIELD_ORDER)[number];
        setError(key, { message: issue.message });
        if (!firstInvalid) firstInvalid = key;
      }

      if (firstInvalid) {
        setFocus(firstInvalid);
      }
      return;
    }

    setStatus("loading");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      let payload: { ok?: boolean; error?: string } | null = null;
      try {
        payload = (await response.json()) as { ok?: boolean; error?: string };
      } catch {
        setStatus("error");
        setServerError(FRIENDLY_SERVER_ERROR);
        return;
      }

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setServerError(payload.error ?? FRIENDLY_SERVER_ERROR);
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setServerError(
        "The message could not be sent. Please try again or email me directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="border border-border bg-surface px-6 py-10 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)]"
        role="status"
        aria-live="polite"
      >
        <p className="t-h3">Message received.</p>
        <p className="mt-3 text-muted">
          Thank you. I&apos;ll read it carefully and get back to you.
        </p>
        <button
          type="button"
          className="mt-6 text-sm font-medium underline underline-offset-4"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="sr-only" aria-live="assertive" aria-atomic="true">
        {errorSummary}
      </div>

      <Field label="Name" error={errors.name?.message} htmlFor="name">
        <input
          id="name"
          autoComplete="name"
          maxLength={contactLimits.name}
          {...register("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </Field>
      <Field label="Email" error={errors.email?.message} htmlFor="email">
        <input
          id="email"
          type="email"
          autoComplete="email"
          maxLength={contactLimits.email}
          {...register("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
      </Field>
      <Field
        label="Organisation"
        optional
        error={errors.organisation?.message}
        htmlFor="organisation"
      >
        <input
          id="organisation"
          autoComplete="organization"
          maxLength={contactLimits.organisation}
          {...register("organisation")}
          aria-invalid={errors.organisation ? true : undefined}
          aria-describedby={
            errors.organisation ? "organisation-error" : undefined
          }
        />
      </Field>
      <Field label="Message" error={errors.message?.message} htmlFor="message">
        <textarea
          id="message"
          rows={6}
          maxLength={contactLimits.message}
          {...register("message")}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
      </Field>

      {status === "error" && serverError ? (
        <p className="max-w-[320px] text-sm break-words text-accent" role="alert">
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        aria-busy={status === "loading" || undefined}
        className="inline-flex min-h-12 min-w-[9.75rem] items-center justify-center bg-foreground px-6 text-sm font-medium text-background transition-[transform,opacity] duration-150 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus)] disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  const errorId = `${htmlFor}-error`;

  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={htmlFor} className="t-label text-muted">
        {label}
        {optional ? (
          <span className="ml-2 normal-case tracking-normal">Optional</span>
        ) : null}
      </label>
      <div
        className={[
          "[&_input]:w-full [&_input]:min-w-0 [&_input]:border-b [&_input]:border-border [&_input]:bg-transparent [&_input]:py-3",
          "[&_textarea]:w-full [&_textarea]:min-w-0 [&_textarea]:resize-y [&_textarea]:border-b [&_textarea]:border-border [&_textarea]:bg-transparent [&_textarea]:py-3",
          "[&_textarea]:break-words [&_textarea]:whitespace-pre-wrap",
          "[&_input]:transition-[border-color,border-bottom-width] [&_input]:duration-150 [&_input]:ease-out",
          "[&_textarea]:transition-[border-color,border-bottom-width] [&_textarea]:duration-150 [&_textarea]:ease-out",
          "[&_input:focus-visible]:border-b-2 [&_input:focus-visible]:border-foreground",
          "[&_textarea:focus-visible]:border-b-2 [&_textarea:focus-visible]:border-foreground",
          "motion-reduce:[&_input]:transition-none motion-reduce:[&_textarea]:transition-none",
        ].join(" ")}
      >
        {children}
      </div>
      {error ? (
        <p
          id={errorId}
          className="max-w-[320px] text-sm break-words text-accent"
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
