import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Home,
  Sprout,
  Users,
  Building2,
  FileDown,
  MessageCircle,
} from "lucide-react";

import { brochure, registration } from "@/content/site";
import { sectors } from "@/content/sectors";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The requested page could not be found. Explore Nepal Agritech International Expo, exhibition sectors and registration information.",
  robots: {
    index: false,
    follow: true,
  },
};

const quickLinks = [
  {
    title: "Visitor Registration",
    description: "Register your interest in visiting the expo.",
    href: registration.visit.href,
    icon: Users,
  },
  {
    title: "Book a Stand",
    description: "Showcase your products and technologies.",
    href: registration.stand.href,
    icon: Building2,
  },
  {
    title: "Exhibition Brochure",
    description: "Explore the official exhibition guide.",
    href: brochure.href,
    icon: FileDown,
  },
  {
    title: "Contact the Organisers",
    description: "Connect with our organising team.",
    href: "/contact",
    icon: MessageCircle,
  },
];

export default function NotFound() {
  return (
    <div className="overflow-hidden bg-[#F8FAF7]">

      {/* ============================================
          PREMIUM 404 SECTION
      ============================================ */}

      <section
        aria-labelledby="not-found-title"
        className="relative isolate overflow-hidden border-b border-[#DCE8DB] bg-[#EEF6ED] py-16 sm:py-20 lg:py-28"
      >
        {/* Decorative background glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[35rem] rounded-full bg-[#A6C93F]/15 blur-[100px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-40 -z-10 size-[30rem] rounded-full bg-[#14803D]/10 blur-[100px]"
        />

        {/* Agricultural field background */}

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 300"
          preserveAspectRatio="none"
          fill="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 w-full text-[#14803D]/10 sm:h-56"
        >
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d={`M-80 ${100 + i * 25}
                  C 280 ${-100 + i * 25},
                    570 ${280 + i * 25},
                    900 ${100 + i * 25}
                  S 1250 ${-40 + i * 25},
                    1520 ${80 + i * 25}`}
              stroke="currentColor"
              strokeWidth="1.5"
            />
          ))}
        </svg>

        <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">

          {/* Main content */}

          <div className="relative lg:col-span-6">

            <div className="inline-flex items-center gap-2 rounded-full border border-[#14803D]/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#105C32]">
              <Sprout
                className="size-4"
                aria-hidden="true"
              />
              Page not found
            </div>

            <h1
              id="not-found-title"
              className="mt-7 max-w-2xl text-[clamp(2.5rem,5vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#0D3524]"
            >
              Looks like you&apos;ve
              <span className="block text-[#14803D]">
                wandered off the field.
              </span>
            </h1>

            <div
              aria-hidden="true"
              className="mt-6 h-1 w-16 rounded-full bg-[#A6C93F]"
            />

            <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-[#526359] sm:text-lg">
              The page you&apos;re looking for may have moved
              or is no longer available. Let&apos;s get you
              back to Nepal Agritech and everything the
              exhibition has to offer.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

              <Link
                href="/"
                className="btn btn--green group min-h-13 rounded-lg px-6"
              >
                <Home
                  className="size-4"
                  aria-hidden="true"
                />

                Back to home

                <ArrowRight
                  className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/sectors"
                className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-lg border border-[#14803D]/25 bg-white/70 px-6 text-sm font-semibold text-[#105C32] transition-colors duration-300 hover:border-[#14803D] hover:bg-white"
              >
                Explore exhibitions

                <ArrowUpRight
                  className="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

            </div>
          </div>

          {/* ========================================
              CUSTOM AGRICULTURAL SVG ILLUSTRATION
          ======================================== */}

          <div
            aria-hidden="true"
            className="relative mx-auto flex w-full max-w-[35rem] items-center justify-center lg:col-span-6"
          >
            <svg
              viewBox="0 0 600 440"
              fill="none"
              className="h-auto w-full select-none"
            >
              <defs>
                <linearGradient
                  id="not-found-leaf"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop stopColor="#A6C93F" />
                  <stop offset="1" stopColor="#14803D" />
                </linearGradient>

                <linearGradient
                  id="not-found-number"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop stopColor="#105C32" />
                  <stop offset="1" stopColor="#0D3524" />
                </linearGradient>
              </defs>

              {/* Background circles */}

              <circle
                cx="300"
                cy="210"
                r="180"
                fill="#E1EFDB"
              />

              <circle
                cx="300"
                cy="210"
                r="155"
                stroke="#B7D4AE"
                strokeDasharray="5 10"
              />

              <circle
                cx="300"
                cy="210"
                r="130"
                stroke="#B7D4AE"
                opacity=".6"
              />

              {/* Large 404 typography */}

              <text
                x="300"
                y="255"
                textAnchor="middle"
                fontSize="175"
                fontWeight="800"
                letterSpacing="-13"
                fill="url(#not-found-number)"
                opacity=".95"
              >
                404
              </text>

              {/* Agricultural field */}

              <g
                stroke="#14803D"
                strokeWidth="2"
                strokeLinecap="round"
                opacity=".35"
              >
                <path d="M70 322Q300 245 530 322" />
                <path d="M60 343Q300 260 540 343" />
                <path d="M50 365Q300 275 550 365" />
                <path d="M40 388Q300 290 560 388" />
              </g>

              {/* Animated plant */}

              <g className="motion-safe:animate-[not-found-sway_5s_ease-in-out_infinite] [transform-box:fill-box] origin-bottom">

                <path
                  d="M300 326C300 278 300 235 300 185"
                  stroke="#105C32"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M300 265C250 265 226 230 220 190C267 192 300 222 300 265Z"
                  fill="url(#not-found-leaf)"
                />

                <path
                  d="M300 230C345 230 372 196 376 155C330 159 300 188 300 230Z"
                  fill="#3FAE4A"
                />

                <path
                  d="M300 195C275 180 265 145 276 115C306 135 319 165 300 195Z"
                  fill="#A6C93F"
                />

                <path
                  d="M300 265L243 211M300 230L353 179"
                  stroke="#105C32"
                  strokeWidth="1.5"
                  opacity=".45"
                />

              </g>

              {/* Ground */}

              <path
                d="M240 327Q300 315 360 327"
                stroke="#105C32"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Floating decorative leaves */}

              <g className="motion-safe:animate-[not-found-float_4s_ease-in-out_infinite]">
                <path
                  d="M115 100C143 91 160 106 165 130C139 133 118 121 115 100Z"
                  fill="#A6C93F"
                  opacity=".8"
                />
                <path
                  d="M117 102L151 121"
                  stroke="#105C32"
                  opacity=".4"
                />
              </g>

              <g className="motion-safe:animate-[not-found-float_5s_ease-in-out_infinite]">
                <path
                  d="M470 85C441 88 430 108 437 130C464 122 478 105 470 85Z"
                  fill="#3FAE4A"
                  opacity=".65"
                />
              </g>

              <circle
                cx="102"
                cy="224"
                r="5"
                fill="#A6C93F"
              />

              <circle
                cx="490"
                cy="210"
                r="7"
                fill="#14803D"
                opacity=".25"
              />

              <circle
                cx="400"
                cy="62"
                r="4"
                fill="#A6C93F"
              />

            </svg>
          </div>
        </div>
      </section>

      {/* ============================================
          QUICK NAVIGATION
      ============================================ */}

      <section
        aria-labelledby="quick-links-title"
        className="py-14 sm:py-18 lg:py-24"
      >
        <div className="shell">

          <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">

            <p className="eyebrow eyebrow--plain">
              Find your way
            </p>

            <h2
              id="quick-links-title"
              className="mt-4 text-3xl font-bold tracking-tight text-[#0D3524] sm:text-4xl"
            >
              Where would you like to go?
            </h2>

            <p className="mt-4 text-[#526359]">
              Continue exploring the exhibition using
              these useful links.
            </p>

          </div>

          <nav aria-label="Helpful pages">

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.href} className="h-full">

                    <Link
                      href={item.href}
                      className="group flex h-full flex-col rounded-2xl border border-[#DCE8DB] bg-white p-6 shadow-[0_4px_24px_-16px_#0D352425] transition-[transform,box-shadow,border-color] duration-300 hover:border-[#14803D]/40 hover:shadow-[0_15px_35px_-20px_#14803D40] motion-safe:hover:-translate-y-1.5"
                    >

                      <div className="flex items-center justify-between">

                        <span className="grid size-13 place-items-center rounded-xl bg-[#EEF6ED] text-[#14803D] transition-colors duration-300 group-hover:bg-[#14803D] group-hover:text-white">

                          <Icon
                            className="size-6"
                            aria-hidden="true"
                          />

                        </span>

                        <ArrowUpRight
                          className="size-5 text-[#14803D]/60 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                          aria-hidden="true"
                        />

                      </div>

                      <h3 className="mt-6 text-lg font-bold leading-snug text-[#0D3524]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#526359]">
                        {item.description}
                      </p>

                    </Link>
                  </li>
                );
              })}

            </ul>
          </nav>

          {/* Exhibition sectors */}

          <nav
            aria-labelledby="not-found-sectors"
            className="mt-12 border-t border-[#DCE8DB] pt-8 sm:mt-16"
          >
            <h2
              id="not-found-sectors"
              className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#526359]"
            >
              Explore our exhibition sectors
            </h2>

            <ul className="mt-5 flex flex-wrap justify-center gap-2.5">

              {sectors.map((sector) => (
                <li key={sector.slug}>

                  <Link
                    href={`/sectors/${sector.slug}`}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#DCE8DB] bg-white px-4 py-2.5 text-sm font-medium text-[#105C32] transition-colors duration-200 hover:border-[#14803D] hover:bg-[#EEF6ED]"
                  >
                    {sector.shortName}

                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />

                  </Link>

                </li>
              ))}

            </ul>
          </nav>

        </div>
      </section>

      {/* Lightweight SVG animations */}

      <style>{`
        @keyframes not-found-sway {
          0%, 100% {
            transform: rotate(-2deg);
          }
          50% {
            transform: rotate(2deg);
          }
        }

        @keyframes not-found-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .motion-safe\\:animate-\\[not-found-sway_5s_ease-in-out_infinite\\],
          .motion-safe\\:animate-\\[not-found-float_4s_ease-in-out_infinite\\],
          .motion-safe\\:animate-\\[not-found-float_5s_ease-in-out_infinite\\] {
            animation: none !important;
          }
        }
      `}</style>

    </div>
  );
}