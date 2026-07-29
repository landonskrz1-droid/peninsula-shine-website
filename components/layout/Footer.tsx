import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { serviceAreas, siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "Service Area", href: "#service-area" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
              {siteConfig.name}
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
              {siteConfig.tagline}
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/60">
            Family owned window cleaning serving Traverse City and the
            surrounding Grand Traverse region.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-white/50">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/70 transition-colors hover:text-accent-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-white/50">
            Service Area
          </h3>
          <ul className="grid grid-cols-1 gap-2">
            {serviceAreas.slice(0, 6).map((area) => (
              <li key={area} className="text-sm font-medium text-white/70">
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-white/50">
            Contact
          </h3>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-accent-light"
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={2} />
            {siteConfig.phone}
          </a>
          <a
            href={siteConfig.emailHref}
            className="flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-accent-light"
          >
            <Mail className="h-4 w-4 shrink-0" strokeWidth={2} />
            {siteConfig.email}
          </a>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.city}, {siteConfig.stateAbbr}</p>
        </Container>
      </div>
    </footer>
  );
}
