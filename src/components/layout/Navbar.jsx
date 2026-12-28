import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { HiChevronDown } from "react-icons/hi2";

import { GROUP_COMPANIES, groupCompanyHref } from "@/data/groupCompanies";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "WHO WE ARE", href: "/who-we-are" },
  { label: "Industries & Locations", href: "/industries-locations" },
  { label: "PEOPLE & CAREERS", href: "/people-careers" },
  {
    label: "The Leadership Institute",
    href: "/leadership-institute",
  },
  {
    label: "Our Group",
    href: "/our-group",
    children: GROUP_COMPANIES.map((company) => ({
      label: company.country,
      description: company.name,
      href: groupCompanyHref(company.id),
    })),
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const desktopNavItems = [
    ...NAV_ITEMS,
    { label: "Contact Us", href: "/contact-us" },
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const onResize = () => {
      if (window.innerWidth >= 992) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <nav
        role="navigation"
        className={[
          "text-[12px] font-semibold uppercase tracking-[0.10em] transition-colors backdrop-blur",
          isScrolled
            ? "bg-[var(--navbar-surface)]"
            : "bg-[var(--navbar-overlay)]",
        ].join(" ")}
      >
        <div className="grid h-[90px] grid-cols-[auto_auto] items-center justify-between gap-6 px-5 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
          {/* Left: logo/brand */}
          <div className="flex items-center">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              <Image
                src="/images/logo2.png"
                alt="alpha migrations logo"
                width={1500}
                height={1394}
                priority
                className="h-12 w-auto object-contain sm:h-16"
              />
            </Link>
          </div>

          {/* Center: main nav items */}
          <div className="hidden min-w-0 items-center justify-end lg:flex">
            <ul className="flex items-center gap-8 text-[12px] xl:gap-10">
              {desktopNavItems.map((item) => (
                <li key={item.label} className={item.children ? "group relative" : undefined}>
                  <Link
                    href={item.href}
                    aria-haspopup={item.children ? "true" : undefined}
                    className="inline-flex items-center gap-1 border-b-2 border-transparent pb-1 text-white transition-colors hover:border-[var(--navbar-accent-strong)] hover:text-white"
                  >
                    {item.label}
                    {item.children && (
                      <HiChevronDown
                        aria-hidden="true"
                        className="text-sm transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                      />
                    )}
                  </Link>

                  {item.children && (
                    <div className="invisible absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 translate-y-2 pt-5 opacity-0 transition duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <ul className="overflow-hidden rounded-tr-[1.75rem] rounded-bl-[1.75rem] border border-white/10 bg-[var(--navbar-surface)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              // Drop focus so the menu closes after the click.
                              onClick={(event) => event.currentTarget.blur()}
                              className="block rounded-tr-[1.25rem] rounded-bl-[1.25rem] px-4 py-3 normal-case tracking-normal transition-colors hover:bg-white/10"
                            >
                              <span className="block text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--navbar-accent)]">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-sm font-medium text-white/85">
                                {child.description}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() =>
                setIsMobileMenuOpen((currentValue) => !currentValue)
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-white"
            >
              <RxHamburgerMenu className="text-2xl" />
            </button>
          </div>
        </div>

        <div
          id="mobile-nav-menu"
          className={[
            "border-t border-white/10 bg-[var(--navbar-surface)] lg:hidden",
            isMobileMenuOpen ? "block" : "hidden",
          ].join(" ")}
        >
          <div className="px-5 py-4">
            <ul className="flex flex-col gap-1 text-[11px]">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-h-11 items-center border-b border-white/10 py-3 text-white transition-colors hover:text-[var(--navbar-accent)]"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-1 border-b border-white/10 pb-2 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex min-h-11 flex-col justify-center py-2 normal-case tracking-normal text-white transition-colors hover:text-[var(--navbar-accent)]"
                          >
                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--navbar-accent)]">
                              {child.label}
                            </span>
                            <span className="text-sm text-white/80">{child.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/contact-us"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-11 items-center py-3 text-white transition-colors hover:text-[var(--navbar-accent)]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
