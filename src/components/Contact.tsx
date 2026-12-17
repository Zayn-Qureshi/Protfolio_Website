import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail, Phone, ArrowUpRight, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROFILE } from "@/data/portfolio";
import { MaskedLine, ScrollReveal, MagneticWrap, EASE_EMIL } from "./MotionPrimitives";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(`Copy failed — email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message noted — feel free to email directly for urgent inquiries.");
      setFormData({ name: "", email: "", message: "" });
    }, 450);
  };

  return (
    <footer id="contact" className="bg-espresso text-alabaster">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left 6 Cols: Editorial Close & Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-[-0.025em] text-alabaster">
              <MaskedLine>Let&apos;s build something</MaskedLine>
              <MaskedLine delay={0.08}>lasting.</MaskedLine>
            </h2>
            <ScrollReveal delay={0.12} y={12}>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-alabaster/70">
                Open to AI engineering, Microsoft Power BI analytics, SAP S/4HANA ABAP, and technical project leadership opportunities.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.18} y={12}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <MagneticWrap strength={4}>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2.5 rounded-lg bg-alabaster px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-alabaster/90 cursor-pointer"
                  >
                    <Mail className="h-4 w-4 text-inknavy" />
                    <span>{PROFILE.email}</span>
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="check"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.15, ease: EASE_EMIL }}
                        >
                          <Check className="h-4 w-4 text-emerald-700" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.15, ease: EASE_EMIL }}
                        >
                          <Copy className="h-3.5 w-3.5 text-espresso/60" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </MagneticWrap>

                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm text-alabaster/85 transition-colors hover:border-white/30 hover:text-alabaster"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span className="font-mono text-xs tabular-nums">{PROFILE.phone}</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right 6 Cols: Clean Direct Note Form */}
          <ScrollReveal delay={0.14} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-white/12 bg-white/[0.03] p-6 sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-alabaster/75">
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border-white/15 bg-white/5 text-alabaster placeholder:text-alabaster/35 focus-visible:ring-goldaccent"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-alabaster/75">
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-white/15 bg-white/5 text-alabaster placeholder:text-alabaster/35 focus-visible:ring-goldaccent"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-msg" className="text-xs font-medium text-alabaster/75">
                  Message
                </label>
                <Textarea
                  id="contact-msg"
                  required
                  rows={3}
                  placeholder="Share a role, project, or collaboration idea..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="resize-none border-white/15 bg-white/5 text-alabaster placeholder:text-alabaster/35 focus-visible:ring-goldaccent"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-goldaccent px-5 py-2.5 text-sm font-semibold text-espresso transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>

        {/* Bottom Copyright & Social Links */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/12 pt-8 text-xs text-alabaster/55 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.
          </div>
          <div className="flex items-center gap-6">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-alabaster transition-colors"
            >
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-alabaster transition-colors"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-alabaster transition-colors"
            >
              Email
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-alabaster transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
