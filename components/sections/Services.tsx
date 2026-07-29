"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section id="services" className="bg-cream py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Services"
          title="Window cleaning for every property"
          description="Residential, commercial, and everything in between — all backed by free estimates and custom quotes."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                className="group flex flex-col gap-3 rounded-lg border border-charcoal/8 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-accent/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-charcoal text-white transition-colors group-hover:bg-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="text-lg font-bold uppercase tracking-tight text-charcoal">
                  {service.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed text-charcoal-soft">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
