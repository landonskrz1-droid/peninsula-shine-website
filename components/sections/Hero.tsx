"use client";

import { motion } from "framer-motion";
import { Phone, Sparkles } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-charcoal pt-16 pb-24 sm:pt-20 sm:pb-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.25),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(37,99,235,0.15),transparent_50%)]" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-start gap-6"
        >
          <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent-light">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            Northern Michigan
          </span>

          <h1 className="text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-white sm:text-6xl md:text-7xl">
            Professional Window Cleaning in{" "}
            <span className="text-accent-light">Northern Michigan</span>
          </h1>

          <p className="max-w-xl text-lg font-medium leading-relaxed text-white/70">
            Bring more natural light into your home with streak-free
            residential and commercial window cleaning.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
            >
              Get Free Estimate
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" strokeWidth={2} />
              Call Now
            </a>
          </div>

          <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                Estimates
              </dt>
              <dd className="font-display text-xl font-bold text-white">
                Always Free
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                Minimum
              </dt>
              <dd className="font-display text-xl font-bold text-white">
                ${siteConfig.minimumCharge} Job
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                Based In
              </dt>
              <dd className="font-display text-xl font-bold text-white">
                {siteConfig.city}
              </dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <ImagePlaceholder
            tone="dark"
            label="Sunlit home exterior with freshly cleaned windows"
            className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]"
          />
        </motion.div>
      </Container>
    </section>
  );
}
