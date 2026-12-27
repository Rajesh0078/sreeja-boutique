import React from "react";
import { Link } from "react-router";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Bridal Collection", to: "/bridal-collection" },
      { label: "Sarees", to: "/sarees" },
      { label: "Jewellery", to: "/jewellery" },
      { label: "Designer Dresses", to: "/dresses" },
      { label: "New Arrivals", to: "/new-arrivals" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Contact Us", to: "/contact" },
      { label: "Frequently Asked Questions", to: "/faq" },
      { label: "Shipping & Delivery", to: "/shipping-policy" },
      { label: "Returns & Exchanges", to: "/returns" },
      { label: "Track Your Order", to: "/track-order" },
    ],
  },
  {
    title: "About the Boutique",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Our Craft", to: "/our-craft" },
      { label: "Visit Our Store", to: "/contact" },
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
];

const Footer = () => {
  return (
    <footer className="mt-16 bg-[#24151A] text-[#F8F1E9]">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10 lg:px-16">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div className="max-w-sm">
            <Link to="/" className="inline-block">
              <span className="font-brand text-4xl font-semibold tracking-wide text-[#D8B982]">
                Sreeja&apos;s
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.36em] text-[#E9DCCB]">
                Bridal Boutique
              </span>
            </Link>
            <p className="mt-6 text-sm leading-7 text-[#D7C9C0]">
              Timeless sarees, thoughtful details and beautiful pieces for
              life&apos;s most special moments. Discover a collection curated
              to make every celebration feel uniquely yours.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="border border-white/25 px-3 py-2 text-xs text-[#E8D6C4] transition-colors hover:border-[#D8B982] hover:text-[#D8B982]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B982]">
                {group.title}
              </h2>
              <ul className="mt-6 space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-[#D7C9C0] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="grid gap-8 border-b border-white/15 py-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B982]">
              Get in touch
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#D7C9C0]">
              We would love to help you find the perfect look.
            </p>
            <a
              href="mailto:hello@sreejasboutique.com"
              className="mt-2 inline-block text-sm text-white hover:text-[#D8B982]"
            >
              hello@sreejasboutique.com
            </a>
            <p className="mt-2 text-sm text-[#D7C9C0]">
              Phone: +91 XXXXX XXXXX
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B982]">
              Boutique hours
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#D7C9C0]">
              For appointments, product enquiries and bridal consultations,
              please get in touch with our team.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B982]">
              A little note
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#D7C9C0]">
              Every piece is chosen with care, so you can celebrate your
              moments with confidence and grace.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 text-xs text-[#BFAFA5] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Sreeja&apos;s Bridal Boutique. All
            rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/cancellation-refund" className="transition-colors hover:text-white">
              Cancellation &amp; Refund
            </Link>
          </div>
          <p className="text-[#D8B982]">Made with care for every occasion.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
