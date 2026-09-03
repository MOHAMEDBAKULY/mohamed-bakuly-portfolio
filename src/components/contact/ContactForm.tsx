"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "@/lib/contact";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactInput>({
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string") {
          setError(field as keyof ContactInput, { message: issue.message });
        }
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
      const payload = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setServerError(payload.error ?? "Something went wrong. Please email me directly.");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setServerError("The message could not be sent. Please try again or email me directly.");
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-border bg-surface px-6 py-10"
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
      <Field label="Name" error={errors.name?.message} htmlFor="name">
        <input id="name" autoComplete="name" {...register("name")} />
      </Field>
      <Field label="Email" error={errors.email?.message} htmlFor="email">
        <input id="email" type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field label="Organisation" optional error={errors.organisation?.message} htmlFor="organisation">
        <input id="organisation" autoComplete="organization" {...register("organisation")} />
      </Field>
      <Field label="Message" error={errors.message?.message} htmlFor="message">
        <textarea id="message" rows={6} {...register("message")} />
      </Field>

      {status === "error" && serverError ? (
        <p className="text-sm text-accent" role="alert">
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 items-center bg-foreground px-6 text-sm font-medium text-background disabled:opacity-60"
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
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="t-label text-muted">
        {label}
        {optional ? <span className="ml-2 normal-case tracking-normal">Optional</span> : null}
      </label>
      <div className="[&_input]:w-full [&_input]:border-b [&_input]:border-border [&_input]:bg-transparent [&_input]:py-3 [&_input]:outline-none [&_textarea]:w-full [&_textarea]:border-b [&_textarea]:border-border [&_textarea]:bg-transparent [&_textarea]:py-3 [&_textarea]:outline-none [&_input:focus]:border-foreground [&_textarea:focus]:border-foreground">
        {children}
      </div>
      {error ? (
        <p className="text-sm text-accent" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
