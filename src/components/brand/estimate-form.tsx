import { cloneElement, isValidElement, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { site } from "@/config/site";
import { BrandButton } from "./buttons";

const schema = z.object({
  firstName: z.string().min(1, "Please enter your first name").max(80),
  phone: z.string().min(7, "Please enter a valid phone number").max(40),
  city: z.string().min(1, "Please enter your city or ZIP").max(80),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  details: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof schema>;

type Status = "idle" | "submitting" | "success" | "error";

export function EstimateForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const endpoint = site.estimateFormEndpoint;
  const honeypot = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { service: "" as unknown as string },
  });

  const onSubmit = async (values: FormValues) => {
    if (status === "submitting") return; // prevent duplicate submissions
    if (!endpoint) {
      // No submission endpoint is configured: never fake a success. Send people to phone/email.
      toast.error("We couldn't send your request online", {
        description: `Please call ${site.phone} or email ${site.email} to request an estimate.`,
      });
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          _subject: "New Website Inquiry — 40 Acres Handyman Services",
          form_source:
            window.location.pathname === "/" ? "Homepage hero form" : "Contact page form",
          source_page: window.location.href,
          _gotcha: honeypot.current?.value ?? "",
        }),
      });
      // Only Formspree's confirmed success (2xx) counts as delivered.
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
      toast.success("Estimate request received", {
        description: "Thank you. Robert will be in touch shortly to discuss your project.",
      });
    } catch {
      setStatus("error");
      toast.error("Something went wrong", {
        description: "Please try again or call us directly.",
      });
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl bg-card p-8 text-center shadow-xl ring-1 ring-border">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="text-xl font-bold text-foreground">Request received</h3>
        <p className="text-sm text-muted-foreground">
          Thank you for reaching out. Robert will be in touch shortly to discuss your project.
        </p>
        <BrandButton variant="outlineLight" size="sm" onClick={() => setStatus("idle")}>
          Send another request
        </BrandButton>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative rounded-xl bg-card p-6 shadow-xl ring-1 ring-border"
    >
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
        Request an Estimate
      </span>
      <h2 className="mt-1 text-2xl font-bold text-foreground">Get An Estimate</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Tell us what you need help with, and we'll get in touch to discuss your project.
      </p>

      <div className="mt-5 space-y-4">
        <Field label="First Name" required error={errors.firstName?.message}>
          <input
            type="text"
            autoComplete="given-name"
            className={inputCls}
            {...register("firstName")}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Phone Number" required error={errors.phone?.message}>
            <input type="tel" autoComplete="tel" className={inputCls} {...register("phone")} />
          </Field>
          <Field label="City or ZIP Code" required error={errors.city?.message}>
            <input
              type="text"
              autoComplete="address-level2"
              className={inputCls}
              {...register("city")}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Email Address" error={errors.email?.message}>
            <input type="email" autoComplete="email" className={inputCls} {...register("email")} />
          </Field>
          <Field label="Service Needed" required error={errors.service?.message}>
            <select className={inputCls} defaultValue="" {...register("service")}>
              <option value="" disabled>
                Select a service…
              </option>
              {site.serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Project Details" error={errors.details?.message}>
          <textarea
            rows={compact ? 3 : 4}
            className={`${inputCls} resize-none`}
            {...register("details")}
          />
        </Field>
      </div>

      {/* Spam honeypot (Formspree _gotcha): hidden from people and assistive tech. */}
      <input
        ref={honeypot}
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          We couldn't send your request. Your details are still here. Please try again, or call{" "}
          {site.phone}.
        </p>
      )}

      <BrandButton
        type="submit"
        variant="amber"
        size="lg"
        className="mt-5 w-full"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          "Request My Estimate"
        )}
      </BrandButton>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Veteran-Owned · Insured · Local
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  // Associate each label with its control (accessibility: label/select-name).
  const id = useId();
  const control = isValidElement<{ id?: string }>(children)
    ? cloneElement(children, { id })
    : children;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-accent">*</span>}
      </label>
      {control}
      {error && <p className="mt-1 text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}
