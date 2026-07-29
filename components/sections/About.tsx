"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <ImagePlaceholder
            label={`${siteConfig.owner} and family, on the job`}
            className="aspect-[4/3] w-full"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex flex-col items-start gap-6"
        >
          <span className="inline-flex items-center gap-2 rounded-md bg-accent-tint px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            <Heart className="h-3.5 w-3.5" strokeWidth={2} />
            About Us
          </span>

          <h2 className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-charcoal sm:text-5xl md:text-6xl">
            Family Owned. Locally Operated.
          </h2>

          <div className="flex flex-col gap-4 text-lg font-medium leading-relaxed text-charcoal-soft">
            <p>
              {siteConfig.name} is family owned and operated by two cousins.
              We take pride in every job, and we treat every home like it is
              our own.
            </p>
            <p>
              We believe Northern Michigan has some of the most beautiful
              views anywhere, and homeowners deserve to enjoy those views
              through spotless windows.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
