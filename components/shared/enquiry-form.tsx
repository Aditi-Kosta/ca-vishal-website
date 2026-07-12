"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { services } from "@/lib/services";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fieldClasses =
  "h-11 w-full rounded-lg border bg-white px-3.5 text-base text-ink-950 placeholder:text-mute focus:outline-none focus:ring-2 focus:ring-accent-600/20";

// ── Validation helpers ────────────────────────────────────────────────────────

function validateName(v: string) {
  if (!v) return "Name is required.";
  if (v.length < 2) return "Name must be at least 2 characters.";
  if (!/^[a-zA-Z\s'.()-]+$/.test(v))
    return "Name should only contain letters, spaces, or punctuation like apostrophes and hyphens.";
  return "";
}

function validatePhone(v: string) {
  if (!v) return "Phone number is required.";
  if (!/^[+\d][\d\s\-()]{7,15}$/.test(v))
    return "Enter a valid Indian mobile number, e.g. 98765 43210.";
  return "";
}

function validateEmail(v: string) {
  if (!v) return ""; // optional field
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
    return "Enter a valid email address.";
  return "";
}

function validateMessage(v: string) {
  if (!v) return "Please describe your requirement.";
  if (v.length < 10) return "Please add a bit more detail (at least 10 characters).";
  return "";
}

type Fields = {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof Fields, string>>;

function validateAll(fields: Fields): FieldErrors {
  return {
    name: validateName(fields.name),
    phone: validatePhone(fields.phone),
    email: validateEmail(fields.email),
    message: validateMessage(fields.message),
  };
}

// ── Component ─────────────────────────────────────────────────────────────────

export function EnquiryForm() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    phone: "",
    email: "",
    topic: services[0]?.name ?? "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof Fields]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    const validators: Record<string, (v: string) => string> = {
      name: validateName,
      phone: validatePhone,
      email: validateEmail,
      message: validateMessage,
    };
    const validate = validators[name];
    if (validate) {
      setErrors((prev) => ({ ...prev, [name]: validate(value.trim()) }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError("");

    // Honeypot check — bots fill hidden fields, humans don't
    const honeypot = (e.currentTarget.elements.namedItem("website") as HTMLInputElement)?.value;
    if (honeypot) return; // silently drop — don't tell the bot it was caught

    const trimmed: Fields = {
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      email: fields.email.trim(),
      topic: fields.topic.trim(),
      message: fields.message.trim(),
    };

    const validationErrors = validateAll(trimmed);
    const hasErrors = Object.values(validationErrors).some(Boolean);
    if (hasErrors) {
      setErrors(validationErrors);
      // Focus first error field
      const firstErrorKey = Object.keys(validationErrors).find(
        (k) => validationErrors[k as keyof Fields]
      );
      if (firstErrorKey) {
        (document.getElementById(firstErrorKey) as HTMLElement)?.focus();
      }
      return;
    }

    setPending(true);
    try {
      const { getFirebaseApp } = await import("@/lib/firebase");
      const { getFirestore, collection, addDoc, serverTimestamp } =
        await import("firebase/firestore");
      await addDoc(collection(getFirestore(getFirebaseApp()), "enquiries"), {
        ...trimmed,
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch {
      setSubmitError("Couldn't send your enquiry — please try WhatsApp instead.");
    } finally {
      setPending(false);
    }
  }

  // ── Success state ────────────────────────────────────────────────────────────

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-accent-600/20 bg-accent-50 p-8 shadow-xs"
      >
        <div className="flex items-center gap-3">
          <CircleCheck aria-hidden="true" className="size-7 shrink-0 text-accent-600" />
          <h3 className="font-display text-xl font-medium text-ink-950">
            Enquiry received.
          </h3>
        </div>
        <p className="mt-3 leading-relaxed">
          I&rsquo;ll get back to you within one business day. If you need a
          faster response, WhatsApp is usually quicker.
        </p>
        <WhatsAppButton
          message="Hi Vishal, I just sent an enquiry through your website — following up here."
          cta="form-success"
          className="mt-5"
        />
      </div>
    );
  }

  // ── Form ─────────────────────────────────────────────────────────────────────

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-5 rounded-2xl border border-line bg-white p-8 shadow-xs"
    >
      {/* Honeypot — hidden from real users, bots fill this in */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0 }}
      />

      <Field
        id="name"
        label="Name"
        required
        error={errors.name}
      >
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={fields.name}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby={errors.name ? "name-error" : undefined}
          aria-invalid={!!errors.name}
          className={inputClasses(!!errors.name)}
        />
      </Field>

      <Field id="phone" label="Phone" required error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          value={fields.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          aria-invalid={!!errors.phone}
          className={inputClasses(!!errors.phone)}
        />
      </Field>

      <Field
        id="email"
        label="Email"
        hint="optional"
        error={errors.email}
      >
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby={errors.email ? "email-error" : undefined}
          aria-invalid={!!errors.email}
          className={inputClasses(!!errors.email)}
        />
      </Field>

      <Field id="topic" label="I need help with">
        <select
          id="topic"
          name="topic"
          value={fields.topic}
          onChange={handleChange}
          className={inputClasses(false)}
        >
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure">Not sure yet</option>
        </select>
      </Field>

      <Field id="message" label="Message" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A few lines about your situation…"
          value={fields.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          className={cn(inputClasses(!!errors.message), "h-auto min-h-32 py-3")}
        />
      </Field>

      {submitError && (
        <p
          role="alert"
          className="flex items-center gap-2 text-sm font-medium text-red-600"
        >
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        data-cta="contact-form"
        className={buttonClasses("primary", "lg", "disabled:opacity-60")}
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function inputClasses(hasError: boolean) {
  return cn(
    fieldClasses,
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
      : "border-line focus:border-accent-600"
  );
}

function Field({
  id,
  label,
  hint,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-ink-950"
      >
        {label}
        {required && <span aria-hidden="true" className="text-red-500">*</span>}
        {hint && <span className="font-normal text-mute">({hint})</span>}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
        >
          <CircleAlert aria-hidden="true" className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}