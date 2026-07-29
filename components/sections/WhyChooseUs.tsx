"use client";

import { motion } from "framer-motion";
import { whyChooseUs } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Trusted care for every window"
          description="A local, family-run crew that treats every property like it's our own."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {whyChooseUs.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="flex flex-col gap-3 rounded-lg border border-charcoal/8 bg-cream p-5 transition-colors hover:border-accent/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-tint text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-charcoal-soft">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
