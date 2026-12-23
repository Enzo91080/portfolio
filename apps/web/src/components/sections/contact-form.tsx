"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { SiteContent } from "@portfolio/content";
import {
  contactErrorCodes,
  contactMessageSchema,
  type ContactErrorCode,
  type Locale,
} from "@portfolio/contracts";
import { useId, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { apiUrl } from "@/lib/env";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  copy: SiteContent["contact"]["form"];
  locale: Locale;
  className?: string;
};

type Status = "idle" | "sent" | "failed";

const fieldClass =
  "mt-1.5 w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-2.5 font-sans text-[16px] caret-accent outline-none transition-[border-color,box-shadow] focus:border-accent focus:shadow-[inset_0_-1px_0_var(--accent)] aria-[invalid=true]:border-danger";

function isErrorCode(value: unknown): value is ContactErrorCode {
  return (contactErrorCodes as readonly unknown[]).includes(value);
}

export function ContactForm({ copy, locale, className }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const id = useId();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: { name: "", email: "", message: "", locale, website: "" },
    mode: "onTouched",
  });

  const errorText = (message?: string) =>
    message ? (isErrorCode(message) ? copy.errors[message] : copy.errors.required) : undefined;

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    try {
      const response = await fetch(`${apiUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Contact API answered ${response.status}`);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  });

  if (status === "sent") {
    return (
      <div role="status" className={cn("font-mono text-[14px] leading-[1.8]", className)}>
        <div aria-hidden="true" className="text-comment">
          $ ./contact.sh --send
        </div>
        <div className="text-str">
          <span aria-hidden="true">✓ </span>
          {copy.sentLabel}
        </div>
        <p className="mt-3 text-[22px] leading-[1.3] font-bold tracking-[-0.03em]">
          {copy.sentTitle}
        </p>
      </div>
    );
  }

  const nameError = errorText(errors.name?.message);
  const emailError = errorText(errors.email?.message);
  const messageError = errorText(errors.message?.message);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("relative grid content-start gap-y-5", className)}
    >
      <Field id={`${id}-name`} label={copy.name} error={nameError}>
        <input
          id={`${id}-name`}
          type="text"
          autoComplete="name"
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? `${id}-name-error` : undefined}
          className={fieldClass}
          {...register("name")}
        />
      </Field>
      <Field id={`${id}-email`} label={copy.email} error={emailError}>
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? `${id}-email-error` : undefined}
          className={fieldClass}
          {...register("email")}
        />
      </Field>
      <Field id={`${id}-message`} label={copy.message} error={messageError}>
        <textarea
          id={`${id}-message`}
          rows={5}
          aria-invalid={Boolean(messageError)}
          aria-describedby={messageError ? `${id}-message-error` : undefined}
          className={cn(fieldClass, "min-h-[120px] resize-y")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot, hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <p className="text-comment text-[13px]">{copy.privacy}</p>
      <Button type="submit" variant="accent" size="block" disabled={isSubmitting}>
        {isSubmitting ? copy.submitting : copy.submit} <span aria-hidden="true">⏎</span>
      </Button>
      {status === "failed" ? (
        <p role="alert" className="text-danger font-mono text-[12.5px]">
          {copy.failure}
        </p>
      ) : null}
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label
        htmlFor={id}
        className={cn("text-muted flex gap-2 font-mono text-[12.5px]", error && "text-danger")}
      >
        <span aria-hidden="true" className="text-str font-medium">
          ›
        </span>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-danger mt-1.5 font-mono text-[12.5px]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
