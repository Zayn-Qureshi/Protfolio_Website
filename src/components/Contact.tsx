import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Check,
  Copy,
  Github,
  Linkedin,
} from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("zaynqureshi4200@gmail.com");
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message received! I'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold font-inter tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Let's Collaborate
          </motion.span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-outfit text-slate-900 tracking-tight">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-slate-500 font-inter text-base max-w-2xl mx-auto">
            Open for software engineering opportunities, AI consulting, or high-impact projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info Cards (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Email Card with Copy Action */}
            <div className="rounded-3xl bg-white/95 border border-slate-200/90 p-7 shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)] space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-outfit text-slate-900">Direct Email</h3>
                <p className="text-xs text-slate-500 font-inter mb-2">Fastest response within 24 hours</p>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-slate-800 select-all">
                    zaynqureshi4200@gmail.com
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone & Location Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-3xl bg-white/95 border border-slate-200/90 p-6 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-3">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs text-slate-400 font-semibold uppercase">Phone</div>
                <a href="tel:+923345160523" className="text-sm font-bold font-inter text-slate-800 hover:text-blue-600 transition-colors block mt-0.5">
                  +92 334 5160523
                </a>
              </div>

              <div className="rounded-3xl bg-white/95 border border-slate-200/90 p-6 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 mb-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-xs text-slate-400 font-semibold uppercase">Location</div>
                <div className="text-sm font-bold font-inter text-slate-800 mt-0.5">
                  Rawalpindi, Pakistan
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-7 shadow-[0_10px_25px_-5px_rgba(37,99,235,0.3)] flex items-center justify-between">
              <div>
                <h4 className="font-outfit font-bold text-lg">Social Profiles</h4>
                <p className="text-xs text-blue-100 font-inter">Let's connect on GitHub & LinkedIn</p>
              </div>
              <div className="flex gap-2">
                <a
                  href="https://github.com/Zayn-Qureshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-blue-600 transition-all cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/muhammad-zain-b0952a238/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white hover:text-blue-600 transition-all cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Message Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-white/95 border border-slate-200/90 p-8 shadow-[0_4px_24px_-4px_rgba(15,23,42,0.06)]">
              <h3 className="text-2xl font-bold font-outfit text-slate-900 mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-slate-500 font-inter mb-6">
                Fill out the form below and I'll get back to you promptly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 font-inter">
                      Your Name
                    </label>
                    <Input
                      placeholder="e.g. Alex Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="rounded-xl border-slate-200 bg-slate-50/50 focus:bg-white h-12 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 font-inter">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="rounded-xl border-slate-200 bg-slate-50/50 focus:bg-white h-12 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 font-inter">
                    Subject / Role
                  </label>
                  <Input
                    placeholder="Project Inquiry / Job Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="rounded-xl border-slate-200 bg-slate-50/50 focus:bg-white h-12 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 font-inter">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell me about your project or role requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="rounded-xl border-slate-200 bg-slate-50/50 focus:bg-white text-sm resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  size="lg"
                  className="w-full rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-base h-13 shadow-[0_4px_16px_rgba(37,99,235,0.25)] transition-all cursor-pointer mt-2"
                >
                  <Send className="mr-2 w-4 h-4" />
                  {isSubmitting ? "Sending Message..." : "Send Message"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
