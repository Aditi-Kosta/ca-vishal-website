import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="bg-ink-950 text-slate-400">
      <div className="container-site grid gap-10 py-16 md:grid-cols-5">
        <div className="md:col-span-1">
          <p className="font-display text-xl font-semibold text-white">
            {siteConfig.name}
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Chartered Accountant. Tax, compliance, audit, and advisory for
            businesses and individuals across India.
          </p>
          <p className="mt-4 text-xs">
            ICAI Membership No. {siteConfig.icaiMembership}
          </p>
        </div>

        <nav aria-label="Services">
          <p className="text-sm font-semibold text-white">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Pages">
          <p className="text-sm font-semibold text-white">Pages</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="transition-colors hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="transition-colors hover:text-white"
              >
                All services
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-white"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Tools">
          <p className="text-sm font-semibold text-white">Tools</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link
                href="/tools/hra-calculator"
                className="transition-colors hover:text-white"
              >
                HRA Calculator
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p>{siteConfig.address}</p>
            <p>{siteConfig.hours}</p>
            <p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link href="/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}