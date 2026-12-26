"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nProvider";

gsap.registerPlugin(ScrollTrigger);

interface ChallengeCardData {
  id: string;
  number: string;
  title: string;
  description: string;
  services: string[];
  image: string;
  imageAlt: string;
  accent: "orange" | "green";
  href: string;
}

const CHALLENGES: ChallengeCardData[] = [
  {
    id: "build-new",
    number: "01",
    title: "Build Something New",
    description: "Websites, applications, platforms and digital products.",
    services: [
      "Web Development",
      "Application Development",
      "Custom Software Development",
      "Digital Product Engineering",
      "UI/UX Design",
    ],
    image: "/images/Homepage/5 cards/build-something-new.webp",
    imageAlt: "Modern digital product development environment",
    accent: "orange",
    href: "/services/web-app-development",
  },
  {
    id: "improve-tech",
    number: "02",
    title: "Improve Existing Technology",
    description: "Strategy, architecture, performance and modernization.",
    services: [
      "IT Strategy & Implementation",
      "Cloud Modernization",
      "System Integration",
      "Technology Consulting",
      "Infrastructure Optimization",
    ],
    image: "/images/Homepage/5 cards/improve-existing-tech.webp",
    imageAlt: "Enterprise technology architecture and modernization",
    accent: "green",
    href: "/services/it-strategy-implementation",
  },
  {
    id: "grow-demand",
    number: "03",
    title: "Grow Digital Demand",
    description: "Digital marketing, SEO, lead generation and growth.",
    services: [
      "Digital Marketing",
      "SEO Services",
      "Brand Development",
      "Lead Generation",
      "Performance Marketing",
    ],
    image: "/images/Homepage/5 cards/grow-digital-demand.webp",
    imageAlt: "Digital marketing analytics and growth dashboard",
    accent: "orange",
    href: "/services/digital-marketing-brand-development",
  },
  {
    id: "use-ai",
    number: "04",
    title: "Use AI Practically",
    description: "AI solutions, automation and intelligent workflows.",
    services: [
      "AI Solutions",
      "Intelligent Automation",
      "AI Integration",
      "Data Analytics",
      "AI-powered Workflows",
    ],
    image: "/images/Homepage/5 cards/use-ai-practically.webp",
    imageAlt: "AI-powered business workflow and automation interface",
    accent: "green",
    href: "/services/ai-portfolio",
  },
  {
    id: "strengthen-gov",
    number: "05",
    title: "Strengthen Governance",
    description: "Risk, compliance, controls and operational improvement.",
    services: [
      "Risk & Compliance",
      "Governance Frameworks",
      "Security Audits",
      "ISO 27001 Preparation",
      "DPDP Act Readiness",
    ],
    image: "/images/Homepage/5 cards/strengthen-governance.webp",
    imageAlt: "Enterprise governance, risk and compliance dashboard",
    accent: "orange",
    href: "/services/risk-compliance-governance",
  },
];

export function BusinessChallengesSection() {
  const { tPhrase } = useI18n();
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const wrappersRef = React.useRef<(HTMLDivElement | null)[]>([]);
  const flippersRef = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!sectionRef.current) return;

    const flippers = flippersRef.current.filter(Boolean) as HTMLDivElement[];
    const wrappers = wrappersRef.current.filter(Boolean) as HTMLDivElement[];

    if (prefersReducedMotion) {
      gsap.set(flippers, { rotateY: 180 });
      return;
    }

    const ctx = gsap.context(() => {
      if (wrappers.length !== 5 || flippers.length !== 5) return;

      const isDesktop = window.innerWidth >= 1024;

      if (isDesktop) {
        const offsetsX = ["208%", "104%", "0%", "-104%", "-208%"];
        const stackY = [-14, -7, 0, 7, 14];
        const stackZ = [-80, -40, 0, -40, -80];

        // Stage 1: Compact 3D stack at center
        wrappers.forEach((el, i) => {
          gsap.set(el, {
            x: offsetsX[i],
            y: stackY[i],
            z: stackZ[i],
            scale: 0.92,
            force3D: true,
          });
        });
        gsap.set(flippers, { rotateY: 0, force3D: true });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        // Stage 2: Natural unfolding & separation
        tl.to(
          wrappers,
          {
            y: (i) => stackY[i] * 2.2,
            z: 0,
            scale: 0.96,
            duration: 0.85,
            ease: "power2.out",
          },
          0.35
        )
          // Stage 3: Spread horizontally into 5 perfectly aligned cards
          .to(
            wrappers,
            {
              x: "0%",
              y: 0,
              z: 0,
              scale: 1,
              duration: 1.05,
              stagger: 0.04,
              ease: "power3.inOut",
            },
            1.15
          )
          // Stage 4 (brief 0.35s hold) -> Stage 5: Synchronized 180° Y-axis 3D flip
          .to(
            flippers,
            {
              rotateY: 180,
              duration: 0.95,
              ease: "power2.inOut",
            },
            2.6
          );
      } else {
        gsap.set(flippers, { rotateY: 0, force3D: true });
        gsap.to(flippers, {
          rotateY: 180,
          duration: 0.85,
          stagger: 0.1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="solutions"
      aria-labelledby="challenges-heading"
      className="relative w-full py-4 sm:py-5 px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#fefaf5] dark:bg-[#16221d] text-[#16221d] dark:text-[#ffffff] overflow-hidden"
    >
      {/* Warm peach circular glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-radial from-[#f7d7b0]/45 via-[#f15e1c]/10 to-transparent blur-3xl"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-5xl mx-auto mb-4 sm:mb-5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#f7d7b0]/50 border border-[#f15e1c]/20 text-[11px] font-bold tracking-[0.2em] uppercase text-[#16221d] dark:text-[#ffffff] mb-1.5">
            {tPhrase("HOW WE HELP")}
          </span>

          <h2
            id="challenges-heading"
            className="font-display font-extrabold text-2xl sm:text-4xl lg:text-[42px] text-[#16221d] dark:text-[#ffffff] tracking-tight leading-[1.1] lg:whitespace-nowrap"
          >
            {tPhrase("Big Goals.")}{" "}
            <span className="text-[#f15e1c]">{tPhrase("Smarter Technology.")}</span>
          </h2>

          <p className="mt-1.5 text-sm sm:text-base text-[#4a5c55] dark:text-[#d3eee4] leading-snug lg:whitespace-nowrap">
            {tPhrase("Select the area closest to your business priority to see how we can assist.")}
          </p>
        </div>

        {/* 5-Card Flipping Row (Desktop: 1 row of 5) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch"
          style={{ perspective: "1400px" }}
        >
          {CHALLENGES.map((card, idx) => {
            const isGreen = card.accent === "green";
            return (
              <div
                key={card.id}
                ref={(el) => {
                  wrappersRef.current[idx] = el;
                }}
                className="relative h-[336px] sm:h-[395px] will-change-transform"
                style={{ perspective: "1200px" }}
              >
                {/* 3D Flipper */}
                <div
                  ref={(el) => {
                    flippersRef.current[idx] = el;
                  }}
                  className="relative w-full h-full will-change-transform"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* FRONT FACE (Visible during stack, unfold & spread) */}
                  <div
                    className="absolute inset-0 rounded-[22px] overflow-hidden border border-[#f7d7b0] dark:border-[#2a3c35] bg-[#16221d] shadow-[0_14px_34px_-12px_rgba(22,34,29,0.2)]"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16221d]/80 via-[#16221d]/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <span
                        className={`inline-block text-[10px] font-mono font-bold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full mb-2 ${
                          isGreen
                            ? "bg-[#2e936f] text-white"
                            : "bg-[#f15e1c] text-white"
                        }`}
                      >
                        {card.number}
                      </span>
                      <h3 className="font-display font-extrabold text-lg text-white leading-snug">
                        {tPhrase(card.title)}
                      </h3>
                    </div>
                  </div>

                  {/* BACK FACE (Revealed after synchronized 180° Y-axis flip) */}
                  <div
                    className="group absolute inset-0 rounded-[22px] bg-[#ffffff] dark:bg-[#1b2823] border border-[#f7d7b0] dark:border-[#2a3c35] shadow-[0_16px_38px_-12px_rgba(241,94,28,0.16)] hover:border-[#f15e1c]/70 transition-colors flex flex-col justify-between overflow-hidden"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    {/* Top Image Banner */}
                    <div className="relative w-full h-28 shrink-0 overflow-hidden bg-[#16221d]">
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#16221d]/65 via-[#16221d]/15 to-transparent" />
                      <span
                        className={`absolute top-2.5 left-3 inline-block text-[10px] font-mono font-bold tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-full shadow-xs ${
                          isGreen
                            ? "bg-[#2e936f] text-white"
                            : "bg-[#f15e1c] text-white"
                        }`}
                      >
                        {card.number}
                      </span>
                    </div>

                    {/* Consistent Content Area */}
                    <div className="flex-1 flex flex-col justify-between p-3 sm:p-4">
                      <div>
                        <h3 className="font-display font-extrabold text-[15px] sm:text-[15.5px] text-[#16221d] dark:text-[#ffffff] leading-tight">
                          {tPhrase(card.title)}
                        </h3>

                        <p className="mt-1 text-[11px] text-[#4a5c55] dark:text-[#d3eee4] leading-snug line-clamp-2 sm:line-clamp-none">
                          {tPhrase(card.description)}
                        </p>

                        {/* Services List */}
                        <ul className="mt-1.5 pt-1.5 sm:mt-2.5 sm:pt-2.5 border-t border-[#f7d7b0]/60 dark:border-[#2a3c35] space-y-1 sm:space-y-1.5">
                          {card.services.map((service) => (
                            <li
                              key={service}
                              className="flex items-start gap-2 text-[11px] font-medium text-[#16221d]/90 dark:text-[#ffffff]/90 leading-tight"
                            >
                              <CheckCircle2
                                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                  isGreen ? "text-[#2e936f]" : "text-[#f15e1c]"
                                }`}
                              />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Explore Approach Button */}
                      <Link
                        href={card.href}
                        className={`mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-200 ${
                          isGreen
                            ? "bg-[#2e936f] hover:bg-[#247a5b] text-white shadow-sm shadow-[#2e936f]/25"
                            : "bg-[#f15e1c] hover:bg-[#d94e10] text-white shadow-sm shadow-[#f15e1c]/25"
                        }`}
                      >
                        <span>{tPhrase("Explore Approach")}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
