import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import { LinkedinIcon, InstagramIcon } from "../ui/SocialIcons";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { Button } from "../ui/Button";
import { CONTACT } from "../../data/content";

interface FormState { name: string; email: string; school: string; message: string; }
const initialState: FormState = { name: "", email: "", school: "", message: "" };
const iconMap = { linkedin: LinkedinIcon, instagram: InstagramIcon };

function validate(v: FormState) {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  if (!v.email.trim()) { e.email = "Please enter an email address."; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) { e.email = "That email address doesn't look right."; }
  if (!v.message.trim()) e.message = "Tell us a little about what you need.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) { setSubmitted(true); setValues(initialState); }
  };

  const fieldClass = (hasError: boolean) =>
    `rounded-xl border px-4 py-2.5 text-sm bg-paper/60 dark:bg-primary-900/60 dark:text-paper focus:outline-none focus:ring-2 focus:ring-accent-400 transition-shadow ${hasError ? "border-secondary-400" : "border-primary-200 dark:border-primary-600/50"}`;

  // Encoded share link for Gobi Arts and Science College, Incubation Centre
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=Gobi+Arts+and+Science+College+Incubation+Centre";

  return (
    <section id="contact" className="py-24 sm:py-28 surface-tint scroll-mt-20">
      <div className="container-page flex flex-col gap-12">
        <SectionHeading
          eyebrow="Contact"
          heading="Bring Acuity Learning Hub to your school"
          subtext="Tell us a bit about your students and we'll follow up to schedule an introductory session."
        />

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8">
          <Reveal className="flex flex-col gap-6">
            <div className="flex flex-col gap-5 rounded-3xl surface border p-7 sm:p-8">
              <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-primary-600 dark:text-primary-300" />
                </span>
                <div>
                  <p className="text-xs text-ink-soft/55 dark:text-paper/40 font-mono uppercase tracking-wider">Email</p>
                  <p className="text-sm font-medium heading-ink group-hover:text-primary-600 dark:group-hover:text-accent-300 transition-colors break-all">{CONTACT.email}</p>
                </div>
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-primary-600 dark:text-primary-300" />
                </span>
                <div>
                  <p className="text-xs text-ink-soft/55 dark:text-paper/40 font-mono uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-medium heading-ink group-hover:text-primary-600 dark:group-hover:text-accent-300 transition-colors">{CONTACT.phone}</p>
                </div>
              </a>
              {/* Dynamic click action container on the absolute office item row as well */}
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                <span className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0 group-hover:bg-accent-500/20 transition-colors">
                  <MapPin className="w-4 h-4 text-primary-600 dark:text-primary-300 group-hover:text-accent-500 transition-colors" />
                </span>
                <div>
                  <p className="text-xs text-ink-soft/55 dark:text-paper/40 font-mono uppercase tracking-wider">Office</p>
                  <p className="text-sm font-medium heading-ink group-hover:text-primary-600 dark:group-hover:text-accent-300 transition-colors">{CONTACT.office}</p>
                </div>
              </a>

              <div className="flex items-center gap-3 pt-2 border-t border-primary-100 dark:border-primary-700/40">
                {CONTACT.social.map((s) => {
                  const Icon = iconMap[s.icon as "linkedin" | "instagram"];
                  return (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                      className="w-9 h-9 rounded-full flex items-center justify-center border border-primary-200 dark:border-primary-600/50 text-primary-500 dark:text-primary-300 hover:bg-primary-500 hover:text-paper hover:border-primary-500 transition-colors">
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* --- UPDATED INTERACTIVE LIVE EMBED MAP BOX --- */}
            <a 
              href={googleMapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              title="Click to view Incubation Centre location on Google Maps"
              className="relative rounded-3xl overflow-hidden border border-primary-200/60 dark:border-primary-700/40 aspect-[4/3] flex items-center justify-center bg-primary-100 dark:bg-primary-900 group shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Live background embed card layer */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.74127027552!2d77.43632387590455!3d11.426297346857187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba921609fffffff%3A0x6bfab01e6a713b18!2sGobi%20Arts%20%26%20Science%20College!5e0!3m2!1sen!2sin!4v1718000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 pointer-events-none opacity-70 dark:opacity-40 filter dark:invert dark:grayscale dark:contrast-125 transition-opacity group-hover:opacity-90 dark:group-hover:opacity-60"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* High-visibility looking banner overlay for desktop & mobile states */}
              <div className="relative z-10 flex flex-col items-center gap-2 bg-paper/90 dark:bg-primary-950/90 backdrop-blur-sm px-5 py-3.5 rounded-2xl border border-primary-200/50 dark:border-primary-800/40 text-primary-600 dark:text-accent-300 max-w-[85%] shadow-sm transform group-hover:scale-102 transition-transform duration-300">
                <MapPin className="w-5 h-5 animate-pulse text-accent-500" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-center text-ink-soft dark:text-paper/80 leading-relaxed">
                  Gobi Arts and Science College<br />
                  <span className="text-accent-600 dark:text-accent-400 font-sans normal-case font-medium text-xs">Incubation Centre • Tap to view map</span>
                </span>
              </div>
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="rounded-3xl surface border p-7 sm:p-9 flex flex-col gap-5">
              {submitted && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-sm text-accent-700 dark:text-accent-300 bg-accent-50 dark:bg-accent-900/30 border border-accent-200 dark:border-accent-700/40 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Thanks — your message has been received. We'll get back to you shortly.
                </motion.div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium heading-ink">Name</label>
                  <input id="name" type="text" value={values.name} onChange={handleChange("name")}
                    aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
                    className={fieldClass(!!errors.name)} />
                  {errors.name && <span id="name-error" className="text-xs text-secondary-600 dark:text-secondary-300">{errors.name}</span>}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium heading-ink">Email</label>
                  <input id="email" type="email" value={values.email} onChange={handleChange("email")}
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                    className={fieldClass(!!errors.email)} />
                  {errors.email && <span id="email-error" className="text-xs text-secondary-600 dark:text-secondary-300">{errors.email}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="school" className="text-sm font-medium heading-ink">
                  School / Organisation <span className="text-ink-soft/40 dark:text-paper/30 font-normal">(optional)</span>
                </label>
                <input id="school" type="text" value={values.school} onChange={handleChange("school")}
                  className={fieldClass(false)} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium heading-ink">Message</label>
                <textarea id="message" rows={4} value={values.message} onChange={handleChange("message")}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${fieldClass(!!errors.message)} resize-none`} />
                {errors.message && <span id="message-error" className="text-xs text-secondary-600 dark:text-secondary-300">{errors.message}</span>}
              </div>

              <Button type="submit" variant="primary" icon={<Send className="w-4 h-4" />} className="w-fit mt-1">
                Send Message
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}