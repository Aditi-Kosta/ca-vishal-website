"use client";

import { useState } from "react";
import { CircleAlert } from "lucide-react";
import { services } from "@/lib/services";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { buttonClasses } from "@/components/ui/button";

const fieldClasses =
  "h-11 w-full rounded-lg border border-line bg-white px-3.5 text-base text-ink-950 placeholder:text-mute focus:border-accent-600 focus:outline-none focus:ring-2 focus:ring-accent-600/20";

type EnquiryState = {
  ok: boolean;
  error?: string;
} | null;

export function EnquiryForm() {
  const [state, setState] = useState<EnquiryState>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (name.length < 2)
      return setState({ ok: false, error: "Please enter your name." });
    if (!/^[+\d][\d\s-]{7,15}$/.test(phone))
      return setState({ ok: false, error: "Please enter a valid phone number." });
    if (message.length < 10)
      return setState({
        ok: false,
        error: "Please describe your requirement in a few words.",
      });

    setPending(true);
    try {
      const { getFirebaseApp } = await import("@/lib/firebase");
      const { getFirestore, collection, addDoc, serverTimestamp } =
        await import("firebase/firestore");
      await addDoc(collection(getFirestore(getFirebaseApp()), "enquiries"), {
        name,
        phone,
        email,
        topic,
        message,
        createdAt: serverTimestamp(),
      });
      setState({ ok: true });
    } catch {
      setState({
        ok: false,
        error: "Couldn't send your enquiry — please try WhatsApp instead.",
      });
    } finally {
      setPending(false);
    }
  }

  if (state?.ok) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-line bg-white p-8 shadow-xs"
      >
        <h3 className="text-xl font-semibold text-ink-950">
          Got it — I&rsquo;ll reply within one business day.
        </h3>
        <p className="mt-2 leading-relaxed">
          Need a faster answer? WhatsApp is usually quicker.
        </p>
        <WhatsAppButton
          message="Hi Vishal, I just sent an enquiry through your website — following up here."
          cta="form-success"
          className="mt-5"
        />
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border border-line bg-white p-8 shadow-xs"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-ink-950"
        >
          Name
        </label>
        <input id="name" name="name" required className={fieldClasses} />
      </div>
      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-sm font-medium text-ink-950"
        >
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className={fieldClasses}
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-ink-950"
        >
          Email <span className="font-normal text-mute">(optional)</span>
        </label>
        <input id="email" name="email" type="email" className={fieldClasses} />
      </div>
      <div>
        <label
          htmlFor="topic"
          className="mb-1.5 block text-sm font-medium text-ink-950"
        >
          I need help with
        </label>
        <select id="topic" name="topic" className={fieldClasses}>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Not sure">Not sure yet</option>
        </select>
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-ink-950"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="A few lines about your situation…"
          className={`${fieldClasses} h-auto min-h-32 py-3`}
          aria-describedby={state?.error ? "form-error" : undefined}
        />
      </div>

      {state?.error && (
        <p
          id="form-error"
          role="alert"
          className="flex items-center gap-2 text-sm font-medium text-red-600"
        >
          <CircleAlert className="size-4" />
          {state.error}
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
