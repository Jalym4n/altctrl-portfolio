import { useEffect, useState, FormEvent } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import SplitWords from "@/components/SplitWords";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { applySEO } from "@/lib/seo";

const GetHelpPage = () => {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      contact: String(fd.get("contact") || "").trim(),
      clientType: String(fd.get("clientType") || ""),
      urgency: String(fd.get("urgency") || "Standard"),
      message: String(fd.get("message") || "").trim(),
      source: "get-help",
    };
    if (!payload.name || !payload.contact || !payload.message) {
      toast.error("Please fill in name, contact, and message.");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke("send-contact-request", { body: payload });
      if (error) throw error;
      setSent(true);
      toast.success("Request sent. We'll be in touch within one business day.");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      toast.error("Couldn't send your request. Please call +1-647-643-7979.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    applySEO({
      title: "Get Help — ALTCTRL Solutions",
      description:
        "Request IT support — call +1-647-643-7979 or email jaleed01@altctrl.run. Free diagnosis, no-fix-no-fee, reply within one business day.",
      canonical: "https://altctrl.run/get-help",
    });
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground">
      <Navbar />

      <PageHero
        centered
        badge="Request help · Replies within one business day"
        form="ring"
        color="coral"
        title={<>Get your device <span className="text-primary">sorted.</span></>}
        lead="Send a few details about your device and the issue. We respond within one business day — sooner for rush requests."
      >
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-surface2 border-2 border-primary/40 shadow-[0_0_60px_-15px_hsl(var(--primary)/0.35)] rounded-lg p-7 md:p-10"
          >
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Your name</label>
              <input name="name" type="text" required maxLength={120} placeholder="Full name" className="bg-background border border-border text-foreground text-base p-4 outline-none focus:border-primary transition-colors rounded-md" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Contact</label>
              <input name="contact" type="text" required maxLength={200} placeholder="Email or phone" className="bg-background border border-border text-foreground text-base p-4 outline-none focus:border-primary transition-colors rounded-md" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Client type</label>
              <select name="clientType" defaultValue="Household / individual" className="bg-background border border-border text-foreground text-base p-4 outline-none focus:border-primary transition-colors rounded-md">
                <option>Household / individual</option>
                <option>Small business</option>
                <option>Enterprise</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">Urgency</label>
              <select name="urgency" defaultValue="Standard" className="bg-background border border-border text-foreground text-base p-4 outline-none focus:border-primary transition-colors rounded-md">
                <option>Standard</option>
                <option>Same-day / rush</option>
                <option>Critical</option>
              </select>
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-[11px] tracking-[3px] text-faint uppercase">What's wrong?</label>
              <textarea name="message" required maxLength={5000} placeholder="Device, symptoms, error messages, when it started…" className="bg-background border border-border text-foreground text-base p-4 outline-none focus:border-primary transition-colors resize-none h-36 rounded-md" />
            </div>
            <button type="submit" disabled={submitting} className="md:col-span-2 w-full font-mono text-[14px] tracking-[3px] text-primary-foreground bg-primary py-5 uppercase cursor-pointer hover:bg-primary/85 transition-colors border-none rounded-md disabled:opacity-60 disabled:cursor-not-allowed">
              {submitting ? "Sending…" : sent ? "Sent ✓ — send another?" : "Send request →"}
            </button>
          </form>
      </PageHero>

      {/* Direct contact */}
      <section className="px-6 md:px-20 py-16 md:py-20 bg-background">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-border" />
            <span className="text-[11px] tracking-[3px] text-faint uppercase">Or reach out directly</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto" data-reveal="stagger">
            <a
              href="tel:+16476437979"
              className="group flex items-center gap-4 bg-surface2 border border-border hover:border-primary rounded-md p-6 transition-colors"
            >
              <span className="text-3xl">📞</span>
              <div className="flex flex-col">
                <span className="text-[11px] tracking-[3px] text-faint uppercase">Call</span>
                <span className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">+1-647-643-7979</span>
              </div>
            </a>
            <a
              href="mailto:jaleed01@altctrl.run"
              className="group flex items-center gap-4 bg-surface2 border border-border hover:border-primary rounded-md p-6 transition-colors"
            >
              <span className="text-3xl">✉️</span>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] tracking-[3px] text-faint uppercase">Email</span>
                <span className="font-display text-lg md:text-xl text-foreground group-hover:text-primary transition-colors truncate">jaleed01@altctrl.run</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetHelpPage;
