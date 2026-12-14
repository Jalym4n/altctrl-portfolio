import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Check, ShieldAlert } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PRODUCT_SHORT_NAME, organizationTypes, provinces, roleOptions, staffCounts, useCaseOptions } from "@/data/blackBox";
import { assessmentMailto, submitAssessmentLead, type AssessmentLead } from "@/lib/submitLead";

const required = (label: string) => z.string().trim().min(1, `${label} is required.`);

const schema = z.object({
  name: required("Your name").max(120),
  role: required("Role"),
  organization: required("Organization name").max(160),
  organizationType: required("Organization type"),
  staffCount: required("Staff count"),
  province: required("Province"),
  useCases: z.array(z.string()),
  email: required("Email").email("Enter a valid email address.").max(200),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(1000, "Keep the message under 1000 characters.").optional(),
  consent: z.boolean().refine(Boolean, "Please confirm we can contact you."),
});

type Values = z.infer<typeof schema>;

const defaults: Values = {
  name: "", role: "", organization: "", organizationType: "", staffCount: "", province: "Ontario",
  useCases: [], email: "", phone: "", message: "", consent: false,
};

const field = "bb-input";

/** "Book a private AI assessment" lead form (context.md, A5). No third-party tracking. */
export default function BlackBoxAssessmentForm() {
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: defaults });
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [lastLead, setLastLead] = useState<AssessmentLead | null>(null);
  const messageLength = form.watch("message")?.length ?? 0;

  const onSubmit = async ({ consent: _consent, ...values }: Values) => {
    // zod has validated every required field; the app tsconfig is non-strict, so infer marks them optional.
    const lead = { ...values, phone: values.phone || undefined, message: values.message || undefined } as AssessmentLead;
    setLastLead(lead);
    try {
      await submitAssessmentLead(lead);
      setStatus("sent");
      form.reset(defaults);
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="bb-form is-done" role="status">
        <span className="bb-form-done-icon"><Check aria-hidden="true" /></span>
        <p className="bb-form-done-title">Thanks. We'll reply within one business day.</p>
        <button type="button" className="kinetic-button" onClick={() => setStatus("idle")}>Send another request</button>
      </div>
    );
  }

  const select = (name: "role" | "organizationType" | "staffCount" | "province", label: string, options: string[], placeholder?: string) => (
    <FormField control={form.control} name={name} render={({ field: f }) => (
      <FormItem className="bb-field">
        <FormLabel>{label}</FormLabel>
        <FormControl>
          <select {...f} className={field}>
            {placeholder && <option value="" disabled>{placeholder}</option>}
            {options.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </FormControl>
        <FormMessage />
      </FormItem>
    )} />
  );

  return (
    <Form {...form}>
      <form className="bb-form" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FormField control={form.control} name="name" render={({ field: f }) => (
          <FormItem className="bb-field">
            <FormLabel>Name</FormLabel>
            <FormControl><input {...f} className={field} autoComplete="name" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        {select("role", "Role", roleOptions, "Select your role")}
        <FormField control={form.control} name="organization" render={({ field: f }) => (
          <FormItem className="bb-field">
            <FormLabel>Organization name</FormLabel>
            <FormControl><input {...f} className={field} autoComplete="organization" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        {select("organizationType", "Organization type", organizationTypes, "Select a type")}
        {select("staffCount", "Approx. staff count", staffCounts, "Select a range")}
        {select("province", "Province", provinces)}

        <FormField control={form.control} name="useCases" render={({ field: f }) => (
          <FormItem className="bb-field is-wide">
            <fieldset>
              <legend className="bb-legend">Use cases of interest</legend>
              <div className="bb-checks">
                {useCaseOptions.map(option => {
                  const checked = f.value.includes(option);
                  const id = `use-${option.replace(/\W+/g, "-").toLowerCase()}`;
                  return (
                    <label key={option} htmlFor={id} className={`bb-check ${checked ? "is-checked" : ""}`}>
                      <Checkbox id={id} checked={checked} onCheckedChange={on => f.onChange(on ? [...f.value, option] : f.value.filter(v => v !== option))} />
                      {option}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </FormItem>
        )} />

        <FormField control={form.control} name="email" render={({ field: f }) => (
          <FormItem className="bb-field">
            <FormLabel>Email</FormLabel>
            <FormControl><input {...f} type="email" className={field} autoComplete="email" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="phone" render={({ field: f }) => (
          <FormItem className="bb-field">
            <FormLabel>Phone <span className="bb-optional">(optional)</span></FormLabel>
            <FormControl><input {...f} type="tel" className={field} autoComplete="tel" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="message" render={({ field: f }) => (
          <FormItem className="bb-field is-wide">
            <FormLabel>Message <span className="bb-optional">(optional)</span></FormLabel>
            <FormControl><textarea {...f} maxLength={1000} rows={4} className={`${field} bb-textarea`} placeholder="Which workflows take the most staff time?" /></FormControl>
            <span className="bb-count" aria-live="polite">{messageLength} / 1000</span>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={form.control} name="consent" render={({ field: f }) => (
          <FormItem className="bb-field is-wide">
            <div className={`bb-check is-consent ${f.value ? "is-checked" : ""}`}>
              <FormControl><Checkbox checked={f.value} onCheckedChange={on => f.onChange(on === true)} onBlur={f.onBlur} /></FormControl>
              <FormLabel>I agree to be contacted about the {PRODUCT_SHORT_NAME}.</FormLabel>
            </div>
            <FormMessage />
          </FormItem>
        )} />

        <p className="bb-phi-notice is-wide"><ShieldAlert size={18} aria-hidden="true" /> Please do not include any patient information in this form.</p>

        {status === "failed" && lastLead && (
          <p className="bb-form-error is-wide" role="alert">
            We couldn't send your request just now. <a href={assessmentMailto(lastLead)}>Email it to us instead</a> or call <a href="tel:+16476437979">+1-647-643-7979</a>.
          </p>
        )}

        <button type="submit" className="kinetic-button is-primary bb-submit is-wide" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Sending..." : <>Book a private AI assessment <ArrowUpRight size={16} aria-hidden="true" /></>}
        </button>
      </form>
    </Form>
  );
}
