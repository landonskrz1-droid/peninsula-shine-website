"use client";

import { motion } from "framer-motion";
import { Clock, Mail, Phone, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { businessHours, siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");

    const subject = encodeURIComponent(`Free Estimate Request — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `${siteConfig.emailHref}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="bg-cream py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Contact"
          title="Get your free estimate"
          description="Tell us about your property and we'll follow up with a custom quote."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-lg border border-charcoal/8 bg-white p-6 shadow-sm lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal-soft"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="rounded-md border border-charcoal/15 bg-white px-4 py-2.5 font-medium text-charcoal outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="phone"
                  className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal-soft"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className="rounded-md border border-charcoal/15 bg-white px-4 py-2.5 font-medium text-charcoal outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal-soft"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="rounded-md border border-charcoal/15 bg-white px-4 py-2.5 font-medium text-charcoal outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="text-xs font-bold uppercase tracking-[0.15em] text-charcoal-soft"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell us about your property and what you'd like cleaned."
                className="resize-none rounded-md border border-charcoal/15 bg-white px-4 py-2.5 font-medium text-charcoal outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
            >
              Send Message
              <Send className="h-4 w-4" strokeWidth={2} />
            </button>

            {status === "sent" ? (
              <p role="status" className="text-sm font-semibold text-accent">
                Your email app should now be open with your message ready to
                send.
              </p>
            ) : null}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-5 rounded-lg bg-charcoal p-6 text-white lg:col-span-2"
          >
            <div>
              <h3 className="text-xl font-bold uppercase tracking-tight">
                Contact Details
              </h3>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 font-semibold text-white/80 transition-colors hover:text-accent-light"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                    <Phone className="h-4 w-4" strokeWidth={2} />
                  </span>
                  {siteConfig.phone}
                </a>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3 font-semibold text-white/80 transition-colors hover:text-accent-light"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white/10">
                    <Mail className="h-4 w-4" strokeWidth={2} />
                  </span>
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="h-px w-full bg-white/10" />

            <div>
              <h3 className="flex items-center gap-2 text-xl font-bold uppercase tracking-tight">
                <Clock className="h-4 w-4 text-accent-light" strokeWidth={2} />
                Business Hours
              </h3>
              <dl className="mt-4 flex flex-col gap-3">
                {businessHours.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-center justify-between text-sm"
                  >
                    <dt className="font-medium text-white/70">
                      {entry.days}
                    </dt>
                    <dd className="font-bold text-white">{entry.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="h-px w-full bg-white/10" />

            <p className="text-sm font-medium leading-relaxed text-white/60">
              Free estimates and custom quotes on every job. $
              {siteConfig.minimumCharge} minimum charge applies.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
