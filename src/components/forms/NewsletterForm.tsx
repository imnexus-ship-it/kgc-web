"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2 } from "lucide-react";
import { submitNewsletterSignup } from "@/lib/actions";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormValues = z.infer<typeof schema>;

export default function NewsletterForm({ light = false }: { light?: boolean }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    const result = await submitNewsletterSignup(data);
    setStatus(result.success ? "success" : "error");
    setMessage(result.message);
    if (result.success) reset();
  };

  if (status === "success") {
    return (
      <p
        role="status"
        className={`flex items-center gap-2 text-sm ${light ? "text-secondary-light" : "text-primary"}`}
      >
        <CheckCircle2 className="h-4 w-4" aria-hidden />
        {message}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
    >
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="Your email address"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "newsletter-email-error" : undefined}
          className={`w-full rounded-full border px-5 py-3 text-sm text-text-dark placeholder:text-text-muted focus:border-primary ${
            errors.email ? "border-red-400" : "border-grey-light"
          } ${light ? "bg-white" : "bg-white"}`}
          {...register("email")}
        />
        {errors.email && (
          <p id="newsletter-email-error" className="mt-1 text-xs text-red-300">
            {errors.email.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-primary-dark transition-colors hover:bg-secondary-light disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Subscribe"}
        <Send className="h-4 w-4" aria-hidden />
      </button>
    </form>
  );
}
