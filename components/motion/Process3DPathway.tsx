"use client";

import * as React from "react";
import { useI18n } from "@/lib/i18n/I18nProvider";

const STEPS = [
  {
    number: "01",
    title: "Discover & Strategize",
    description: "Understand your goals, analyze challenges and design a clear roadmap.",
  },
  {
    number: "02",
    title: "Build & Implement",
    description: "Design, develop and deploy the right solution.",
  },
  {
    number: "03",
    title: "Launch & Verify",
    description: "Test, validate and ensure successful release.",
  },
  {
    number: "04",
    title: "Optimize & Scale",
    description: "Continuously improve performance and drive growth.",
  },
] as const;

function TargetIllustration() {
  return (
    <svg viewBox="0 0 190 150" role="img" aria-label="Target and compass strategic planning illustration">
      <rect x="18" y="20" width="92" height="96" rx="7" fill="#ffffff" stroke="#f7d7b0" />
      <rect x="29" y="31" width="42" height="7" rx="3.5" fill="#f7d7b0" />
      <rect x="29" y="48" width="64" height="5" rx="2.5" fill="#f7d7b0" />
      <rect x="29" y="62" width="64" height="5" rx="2.5" fill="#f7d7b0" />
      <rect x="29" y="76" width="18" height="27" rx="3" fill="#f15e1c" />
      <rect x="53" y="62" width="18" height="41" rx="3" fill="#f7d7b0" />
      <rect x="77" y="69" width="18" height="34" rx="3" fill="#f7d7b0" />
      <circle cx="126" cy="85" r="43" fill="#f15e1c" />
      <circle cx="126" cy="85" r="31" fill="#ffffff" />
      <circle cx="126" cy="85" r="20" fill="#f15e1c" />
      <circle cx="126" cy="85" r="9" fill="#ffffff" />
      <path d="M126 85 L171 40" stroke="#2e936f" strokeWidth="7" strokeLinecap="round" />
      <path d="M171 40 L183 42 L176 54 L171 40 Z" fill="#16221d" />
      <path d="M171 40 L155 29 L151 39 Z" fill="#2e936f" />
      <ellipse cx="126" cy="130" rx="66" ry="8" fill="#f7d7b0" opacity=".55" />
    </svg>
  );
}

function LaptopIllustration() {
  return (
    <svg viewBox="0 0 190 150" role="img" aria-label="Laptop code and technology components illustration">
      <rect x="108" y="24" width="55" height="48" rx="5" fill="#f7d7b0" opacity=".55" />
      <rect x="115" y="31" width="40" height="34" rx="3" fill="#ffffff" />
      <rect x="46" y="35" width="92" height="70" rx="7" fill="#16221d" transform="rotate(-5 92 70)" />
      <rect x="53" y="42" width="78" height="54" rx="3" fill="#1b2823" transform="rotate(-5 92 69)" />
      <path d="M82 68 L69 75 L82 82 M106 68 L119 75 L106 82 M99 63 L89 87" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 106 L132 98 L151 114 L63 124 Z" fill="#f7d7b0" />
      <path d="M51 104 L132 98 L142 108 L61 116 Z" fill="#16221d" />
      <circle cx="137" cy="99" r="24" fill="#f15e1c" />
      <circle cx="137" cy="99" r="7" fill="#ffffff" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <rect key={angle} x="133" y="72" width="8" height="14" rx="3" fill="#f15e1c" transform={`rotate(${angle} 137 99)`} />
      ))}
      <ellipse cx="98" cy="128" rx="69" ry="7" fill="#f7d7b0" opacity=".55" />
    </svg>
  );
}

function RocketIllustration() {
  return (
    <svg viewBox="0 0 190 150" role="img" aria-label="Rocket launch and verification illustration">
      <rect x="18" y="30" width="112" height="82" rx="8" fill="#ffffff" stroke="#16221d" strokeWidth="6" transform="rotate(-7 74 71)" />
      <rect x="29" y="42" width="91" height="57" rx="4" fill="#ffffff" transform="rotate(-7 74 71)" />
      <circle cx="38" cy="49" r="2" fill="#f15e1c" />
      <circle cx="45" cy="48" r="2" fill="#f7d7b0" />
      <rect x="29" y="55" width="91" height="3" fill="#f7d7b0" transform="rotate(-7 74 71)" />
      <path d="M91 43 C111 44 123 60 119 80 C115 101 97 111 78 104 C59 97 58 73 69 56 C74 48 82 43 91 43 Z" fill="#f15e1c" />
      <path d="M91 43 C103 44 112 54 116 66 C102 61 88 54 78 45 Z" fill="#f7d7b0" />
      <circle cx="99" cy="66" r="9" fill="#ffffff" />
      <path d="M72 90 L54 108 L66 111 L81 98 Z" fill="#2e936f" />
      <path d="M109 91 L127 108 L116 111 L101 99 Z" fill="#2e936f" />
      <circle cx="145" cy="88" r="22" fill="#2e936f" />
      <path d="M135 88 L142 95 L155 79" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="91" cy="128" rx="70" ry="8" fill="#f7d7b0" opacity=".55" />
    </svg>
  );
}

function AnalyticsIllustration() {
  return (
    <svg viewBox="0 0 190 150" role="img" aria-label="Rising analytics bars and growth arrow illustration">
      <rect x="35" y="107" width="34" height="25" rx="3" fill="#2e936f" />
      <rect x="74" y="87" width="34" height="45" rx="3" fill="#2e936f" />
      <rect x="113" y="65" width="34" height="67" rx="3" fill="#16221d" />
      <rect x="38" y="92" width="28" height="15" rx="2" fill="#16221d" opacity=".28" />
      <rect x="77" y="72" width="28" height="15" rx="2" fill="#16221d" opacity=".28" />
      <rect x="116" y="50" width="28" height="15" rx="2" fill="#16221d" opacity=".28" />
      <path d="M33 95 C70 91 100 68 139 35" fill="none" stroke="#f15e1c" strokeWidth="9" strokeLinecap="round" />
      <path d="M139 35 L138 58 L158 52 L139 35 Z" fill="#f15e1c" />
      <ellipse cx="95" cy="137" rx="72" ry="8" fill="#f7d7b0" opacity=".55" />
    </svg>
  );
}

const ILLUSTRATIONS = [
  <TargetIllustration key="target" />,
  <LaptopIllustration key="laptop" />,
  <RocketIllustration key="rocket" />,
  <AnalyticsIllustration key="analytics" />,
] as const;

export function Process3DPathway() {
  const { tPhrase } = useI18n();
  const pathRef = React.useRef<SVGPathElement | null>(null);
  const progressRef = React.useRef<SVGPathElement | null>(null);
  const arrowRef = React.useRef<SVGGElement | null>(null);

  React.useEffect(() => {
    const path = pathRef.current;
    const progress = progressRef.current;
    const arrow = arrowRef.current;
    if (!path || !progress || !arrow) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const point = path.getPointAtLength(path.getTotalLength());
      arrow.setAttribute("transform", `translate(${point.x} ${point.y})`);
      progress.setAttribute("stroke-dashoffset", "0");
      return;
    }

    const length = path.getTotalLength();
    progress.style.strokeDasharray = "7 8";
    progress.style.strokeDashoffset = "0";
    let frame = 0;
    let startedAt: number | null = null;
    const duration = 9000;

    const animate = (time: number) => {
      if (startedAt === null) startedAt = time;
      const elapsed = (time - startedAt) % duration;
      const raw = elapsed / duration;
      const ease = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const distance = length * ease;
      const point = path.getPointAtLength(distance);
      const ahead = path.getPointAtLength(Math.min(length, distance + 2));
      const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * (180 / Math.PI);

      progress.style.strokeDashoffset = `${-distance * 0.35}`;
      arrow.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="process-journey">
      <div className="process-desktop" aria-label="Four-stage business process journey">
        <svg className="process-path" viewBox="0 0 1200 360" aria-hidden="true">
          <path
            ref={pathRef}
            d="M 500 80 C 600 80, 650 80, 700 80 C 760 80, 760 210, 700 210 C 650 210, 600 210, 500 210"
            fill="none"
            stroke="#e9a477"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="7 8"
          />
          <path
            ref={progressRef}
            d="M 500 80 C 600 80, 650 80, 700 80 C 760 80, 760 210, 700 210 C 650 210, 600 210, 500 210"
            fill="none"
            stroke="#f15e1c"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="7 8"
          />

          <g className="process-destination" transform="translate(680 80)">
            <path d="M 0 -4 L 7 0 L 0 4 Z" fill="#f15e1c" />
          </g>
          <g className="process-destination" transform="translate(700 190) rotate(90)">
            <path d="M 0 -4 L 7 0 L 0 4 Z" fill="#f15e1c" />
          </g>
          <g className="process-destination" transform="translate(520 210) rotate(180)">
            <path d="M 0 -4 L 7 0 L 0 4 Z" fill="#f15e1c" />
          </g>

          <g ref={arrowRef} className="process-arrow">
            <circle r="3.5" fill="#f15e1c" />
          </g>
        </svg>

        {STEPS.map((step, index) => (
          <article
            key={step.number}
            className={`process-card process-card-${index + 1}`}
          >
            <span className="process-number">{step.number}</span>
            <div className="process-copy">
              <h3>{tPhrase(step.title)}</h3>
              <p>{step.description}</p>
            </div>
            <div className="process-illustration">{ILLUSTRATIONS[index]}</div>
          </article>
        ))}
      </div>

      <div className="process-mobile" aria-label="Four-stage business process journey">
        <div className="process-mobile-line" aria-hidden="true" />
        <span className="process-mobile-arrow" aria-hidden="true" />
        {STEPS.map((step, index) => (
          <article className="process-mobile-card" key={step.number}>
            <span className="process-mobile-node" aria-hidden="true" />
            <span className="process-number">{step.number}</span>
            <div className="process-mobile-content">
              <h3>{tPhrase(step.title)}</h3>
              <p>{step.description}</p>
              <div className="process-illustration">{ILLUSTRATIONS[index]}</div>
            </div>
          </article>
        ))}
      </div>

      <style jsx>{`
        .process-journey {
          width: 100%;
          color: #16221d;
        }
        .process-desktop {
          position: relative;
          width: 100%;
          max-width: 1200px;
          height: 360px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 500px));
          grid-template-rows: repeat(2, 150px);
          justify-content: space-between;
          align-content: space-between;
        }
        .process-path {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
          overflow: visible;
          pointer-events: none;
        }
        .process-card {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 150px;
          display: grid;
          grid-template-columns: 72px minmax(0, 1fr) 100px;
          align-items: center;
          gap: 10px;
          padding: 10px 12px 10px 16px;
          border: 1.5px solid #f7d7b0;
          border-radius: 24px;
          background: #ffffff;
          box-shadow: 0 14px 28px -20px rgba(22, 34, 29, 0.24);
        }
        .process-card-1 {
          grid-column: 1;
          grid-row: 1;
        }
        .process-card-2 {
          grid-column: 2;
          grid-row: 1;
          grid-template-columns: 72px minmax(0, 1fr) 100px;
        }
        .process-card-2 .process-copy {
          grid-column: 2;
        }
        .process-card-2 .process-illustration {
          grid-column: 3;
        }
        .process-card-2 .process-number {
          grid-column: 1;
        }
        .process-card-3 {
          grid-column: 2;
          grid-row: 2;
        }
        .process-card-4 {
          grid-column: 1;
          grid-row: 2;
          grid-template-columns: 72px minmax(0, 1fr) 100px;
        }
        .process-card-4 .process-copy {
          grid-column: 2;
        }
        .process-card-4 .process-illustration {
          grid-column: 3;
        }
        .process-card-4 .process-number {
          grid-column: 1;
        }
        .process-number {
          color: #f15e1c;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 42px;
          font-weight: 800;
          line-height: 1;
          text-align: center;
          text-shadow: 0 1px 0 #f15e1c;
        }
        .process-copy {
          min-width: 0;
          position: relative;
        }
        .process-copy::before {
          content: "";
          position: absolute;
          left: -12px;
          top: 2px;
          bottom: 2px;
          width: 1px;
          background: #f7d7b0;
        }
        .process-copy h3,
        .process-mobile-card h3 {
          margin: 0 0 8px;
          color: #16221d;
          font-size: 18px;
          font-weight: 850;
          line-height: 1.15;
        }
        .process-copy p,
        .process-mobile-card p {
          margin: 0;
          color: #4a5c55;
          font-size: 12.5px;
          line-height: 1.45;
        }
        .process-illustration {
          width: 100px;
          height: 110px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .process-illustration :global(svg) {
          width: 100%;
          height: 100%;
        }
        .process-destination,
        .process-arrow {
          pointer-events: none;
        }
        .process-mobile {
          display: none;
        }
        @keyframes processNodePulse {
          50% {
            opacity: .72;
          }
        }
        @keyframes processMobileJourney {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(800px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .process-node {
            animation: none;
          }
          .process-mobile-arrow {
            animation: none;
            bottom: 36px;
            top: auto;
          }
        }
        @media (min-width: 1024px) and (max-width: 1366px) {
          .process-desktop {
            height: 320px;
            grid-template-columns: repeat(2, minmax(0, 455px));
            grid-template-rows: repeat(2, 140px);
          }
          .process-card {
            height: 140px;
            grid-template-columns: 64px minmax(0, 1fr) 90px;
          }
          .process-card-2,
          .process-card-4 {
            grid-template-columns: 64px minmax(0, 1fr) 90px;
          }
          .process-number {
            font-size: 38px;
          }
          .process-copy h3 {
            font-size: 16.5px;
            margin-bottom: 5px;
          }
          .process-copy p {
            font-size: 11.5px;
            line-height: 1.38;
          }
          .process-illustration {
            width: 90px;
            height: 100px;
          }
        }
        @media (max-width: 1023px) {
          .process-desktop {
            display: none;
          }
          .process-mobile {
            display: block;
            position: relative;
            max-width: 680px;
            margin: 0 auto;
            padding: 8px 0 8px 32px;
          }
          .process-mobile-line {
            position: absolute;
            left: 11px;
            top: 26px;
            bottom: 36px;
            width: 3px;
            border-radius: 999px;
            background: #f7d7b0;
            box-shadow: 0 0 12px rgba(241, 94, 28, .12);
          }
          .process-mobile-arrow {
            position: absolute;
            z-index: 3;
            left: 5px;
            top: 26px;
            width: 15px;
            height: 15px;
            border-radius: 999px;
            background: #f15e1c;
            box-shadow: 0 0 10px rgba(241, 94, 28, .55);
            animation: processMobileJourney 9s ease-in-out infinite;
          }
          .process-mobile-card {
            position: relative;
            display: grid;
            grid-template-columns: 82px 1fr;
            min-height: 210px;
            margin-bottom: 18px;
            padding: 18px;
            border: 1.5px solid #f7d7b0;
            border-radius: 24px;
            background: #ffffff;
            box-shadow: 0 12px 24px -18px rgba(22, 34, 29, .22);
          }
          .process-mobile-card:last-child {
            margin-bottom: 0;
          }
          .process-mobile-node {
            position: absolute;
            left: -27px;
            top: 50%;
            width: 14px;
            height: 14px;
            border: 3px solid #f15e1c;
            border-radius: 999px;
            background: #ffffff;
          }
          .process-mobile-card .process-number {
            align-self: start;
            font-size: 42px;
          }
          .process-mobile-content {
            min-width: 0;
          }
          .process-mobile-content .process-illustration {
            width: 180px;
            height: 118px;
            margin: 2px 0 -10px auto;
          }
        }
        @media (max-width: 560px) {
          .process-mobile {
            padding-left: 24px;
          }
          .process-mobile-line {
            left: 7px;
          }
          .process-mobile-arrow {
            left: 1px;
          }
          .process-mobile-card {
            grid-template-columns: 64px 1fr;
            min-height: 220px;
            padding: 16px 12px;
          }
          .process-mobile-node {
            left: -23px;
          }
          .process-mobile-card .process-number {
            font-size: 34px;
          }
          .process-mobile-card h3 {
            font-size: 18px;
          }
          .process-mobile-card p {
            font-size: 13px;
          }
          .process-mobile-content .process-illustration {
            width: 155px;
            height: 110px;
          }
        }
        :global(.dark) .process-card,
        :global(.dark) .process-mobile-card {
          background: #1b2823;
          border-color: #2a3c35;
        }
        :global(.dark) .process-copy h3,
        :global(.dark) .process-mobile-card h3 {
          color: #ffffff;
        }
        :global(.dark) .process-copy p,
        :global(.dark) .process-mobile-card p {
          color: #d3eee4;
        }
        :global(.dark) .process-mobile-node {
          background: #1b2823;
        }
      `}</style>
    </div>
  );
}
