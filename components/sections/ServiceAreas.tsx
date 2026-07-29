"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { serviceAreas, siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ServiceAreas() {
  return (
    <section id="service-area" className="bg-charcoal py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          tone="light"
          eyebrow="Service Area"
          title="Proudly serving the Grand Traverse region"
          description={`Based in ${siteConfig.city}, ${siteConfig.state}, and serving the surrounding communities.`}
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                <MapPin
                  className="h-4 w-4 shrink-0 text-accent-light"
                  strokeWidth={2}
                />
                <span className="text-sm font-bold uppercase tracking-wide">
                  {area}
                </span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-charcoal-light to-charcoal"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.2),transparent_65%)]" />
            <div className="relative flex flex-col items-center gap-3 px-6 text-center">
              <MapPin className="h-8 w-8 text-white/40" strokeWidth={1.5} />
              <p className="text-sm font-semibold text-white/50">
                Map placeholder — interactive service area map coming soon
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
