"use client";

import { ArrowUpRight, Layers3 } from "lucide-react";
import { motion } from "framer-motion";
import type { PortfolioContent } from "@/lib/portfolio-content";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const gradientClasses = [
  "project-gradient-1",
  "project-gradient-2",
  "project-gradient-3",
  "project-gradient-4",
  "project-gradient-5",
  "project-gradient-6",
];

/* ── Inline SVG illustrations per project tag ── */
function ProjectIllustration({ tag }: { tag: string }) {
  const common = "absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 h-20 w-20 sm:h-28 sm:w-28 opacity-60 group-hover:opacity-80 transition-opacity duration-500 drop-shadow-lg";

  switch (tag) {
    /* Agentic AI — brain with neural connections */
    case "Agentic AI":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="52" r="30" stroke="rgba(137,167,255,0.6)" strokeWidth="2" fill="rgba(137,167,255,0.08)" />
          <circle cx="60" cy="52" r="20" stroke="rgba(137,167,255,0.4)" strokeWidth="1.5" fill="rgba(137,167,255,0.05)" />
          {/* Brain halves */}
          <path d="M60 32 C45 32 40 42 42 52 C44 62 55 72 60 72" stroke="rgba(90,228,199,0.7)" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M60 32 C75 32 80 42 78 52 C76 62 65 72 60 72" stroke="rgba(90,228,199,0.7)" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Neural nodes */}
          <circle cx="48" cy="44" r="3" fill="rgba(137,167,255,0.9)" />
          <circle cx="72" cy="44" r="3" fill="rgba(137,167,255,0.9)" />
          <circle cx="60" cy="38" r="2.5" fill="rgba(248,195,122,0.9)" />
          <circle cx="52" cy="58" r="2.5" fill="rgba(90,228,199,0.9)" />
          <circle cx="68" cy="58" r="2.5" fill="rgba(90,228,199,0.9)" />
          {/* Connections */}
          <line x1="48" y1="44" x2="60" y2="38" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="72" y1="44" x2="60" y2="38" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="48" y1="44" x2="52" y2="58" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="72" y1="44" x2="68" y2="58" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Orbiting dots */}
          <circle cx="30" cy="40" r="4" fill="rgba(248,195,122,0.5)" />
          <circle cx="90" cy="40" r="4" fill="rgba(248,195,122,0.5)" />
          <circle cx="60" cy="90" r="4" fill="rgba(137,167,255,0.5)" />
          <line x1="34" y1="40" x2="48" y2="44" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="86" y1="40" x2="72" y2="44" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="60" y1="86" x2="60" y2="72" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3" />
          {/* Glassmorphic panel */}
          <rect x="18" y="80" rx="8" ry="8" width="36" height="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect x="22" y="85" width="16" height="2" rx="1" fill="rgba(137,167,255,0.5)" />
          <rect x="22" y="90" width="28" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="66" y="80" rx="8" ry="8" width="36" height="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect x="70" y="85" width="12" height="2" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="70" y="90" width="24" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
        </svg>
      );

    /* RAG Systems — document + vector search */
    case "RAG Systems":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Document stack */}
          <rect x="14" y="18" rx="6" ry="6" width="40" height="52" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <rect x="18" y="14" rx="6" ry="6" width="40" height="52" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <rect x="24" y="24" width="28" height="2" rx="1" fill="rgba(255,255,255,0.35)" />
          <rect x="24" y="30" width="22" height="2" rx="1" fill="rgba(255,255,255,0.25)" />
          <rect x="24" y="36" width="26" height="2" rx="1" fill="rgba(255,255,255,0.25)" />
          <rect x="24" y="42" width="18" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="24" y="48" width="24" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          {/* Arrow from doc to vector */}
          <path d="M58 44 L70 44" stroke="rgba(248,195,122,0.6)" strokeWidth="2" strokeLinecap="round" markerEnd="url(#arrowhead)" />
          <defs><marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="rgba(248,195,122,0.6)" /></marker></defs>
          {/* Vector space — scattered dots */}
          <rect x="66" y="16" rx="10" ry="10" width="44" height="56" fill="rgba(137,167,255,0.08)" stroke="rgba(137,167,255,0.35)" strokeWidth="1.5" />
          <circle cx="78" cy="30" r="3" fill="rgba(137,167,255,0.7)" />
          <circle cx="92" cy="36" r="3" fill="rgba(137,167,255,0.7)" />
          <circle cx="84" cy="48" r="3" fill="rgba(90,228,199,0.7)" />
          <circle cx="96" cy="52" r="3" fill="rgba(90,228,199,0.7)" />
          <circle cx="74" cy="56" r="3" fill="rgba(248,195,122,0.7)" />
          <circle cx="88" cy="26" r="2" fill="rgba(248,195,122,0.5)" />
          <circle cx="100" cy="44" r="2" fill="rgba(137,167,255,0.5)" />
          {/* Similarity lines */}
          <line x1="78" y1="30" x2="92" y2="36" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="84" y1="48" x2="96" y2="52" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="84" y1="48" x2="78" y2="30" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          {/* Search magnifier */}
          <circle cx="40" cy="88" r="14" stroke="rgba(248,195,122,0.5)" strokeWidth="2" fill="rgba(248,195,122,0.06)" />
          <line x1="50" y1="98" x2="58" y2="106" stroke="rgba(248,195,122,0.5)" strokeWidth="3" strokeLinecap="round" />
          {/* Result panel */}
          <rect x="66" y="80" rx="6" ry="6" width="44" height="24" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect x="72" y="86" width="20" height="2" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="72" y="92" width="32" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="72" y="97" width="24" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
        </svg>
      );

    /* Automation — gears + workflow */
    case "Automation":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Large gear */}
          <circle cx="44" cy="46" r="18" stroke="rgba(248,195,122,0.5)" strokeWidth="2" fill="rgba(248,195,122,0.08)" />
          <circle cx="44" cy="46" r="10" stroke="rgba(248,195,122,0.4)" strokeWidth="1.5" fill="rgba(248,195,122,0.04)" />
          {/* Gear teeth */}
          <rect x="40" y="24" width="8" height="8" rx="2" fill="rgba(248,195,122,0.35)" />
          <rect x="40" y="60" width="8" height="8" rx="2" fill="rgba(248,195,122,0.35)" />
          <rect x="22" y="42" width="8" height="8" rx="2" fill="rgba(248,195,122,0.35)" />
          <rect x="58" y="42" width="8" height="8" rx="2" fill="rgba(248,195,122,0.35)" />
          {/* Small gear */}
          <circle cx="76" cy="36" r="12" stroke="rgba(137,167,255,0.5)" strokeWidth="1.5" fill="rgba(137,167,255,0.08)" />
          <circle cx="76" cy="36" r="6" stroke="rgba(137,167,255,0.4)" strokeWidth="1" fill="rgba(137,167,255,0.04)" />
          <rect x="73" y="21" width="6" height="6" rx="1.5" fill="rgba(137,167,255,0.35)" />
          <rect x="73" y="45" width="6" height="6" rx="1.5" fill="rgba(137,167,255,0.35)" />
          <rect x="61" y="33" width="6" height="6" rx="1.5" fill="rgba(137,167,255,0.35)" />
          <rect x="85" y="33" width="6" height="6" rx="1.5" fill="rgba(137,167,255,0.35)" />
          {/* Workflow arrow */}
          <path d="M44 68 L44 78 L90 78 L90 68" stroke="rgba(90,228,199,0.5)" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="4 3" />
          {/* Pipeline nodes */}
          <rect x="14" y="84" rx="8" ry="8" width="28" height="22" fill="rgba(255,255,255,0.08)" stroke="rgba(90,228,199,0.4)" strokeWidth="1.5" />
          <rect x="18" y="90" width="14" height="2" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="18" y="96" width="20" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <path d="M46 95 L54 95" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="56" y="84" rx="8" ry="8" width="28" height="22" fill="rgba(255,255,255,0.08)" stroke="rgba(248,195,122,0.4)" strokeWidth="1.5" />
          <rect x="60" y="90" width="14" height="2" rx="1" fill="rgba(248,195,122,0.5)" />
          <rect x="60" y="96" width="20" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <path d="M88 95 L96 95" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="104" cy="95" r="8" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.4)" strokeWidth="1.5" />
          <path d="M100 95 L103 98 L108 92" stroke="rgba(90,228,199,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* Conversational Commerce — chat bubbles */
    case "Conversational Commerce":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Phone frame */}
          <rect x="30" y="8" rx="12" ry="12" width="60" height="100" fill="rgba(137,167,255,0.06)" stroke="rgba(137,167,255,0.4)" strokeWidth="1.5" />
          <rect x="34" y="16" rx="4" ry="4" width="52" height="78" fill="rgba(0,0,0,0.15)" />
          {/* Chat bubble left (bot) */}
          <rect x="38" y="22" rx="8" ry="8" width="34" height="16" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.4)" strokeWidth="1" />
          <rect x="42" y="27" width="18" height="2" rx="1" fill="rgba(90,228,199,0.6)" />
          <rect x="42" y="32" width="24" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          {/* Chat bubble right (user) */}
          <rect x="50" y="44" rx="8" ry="8" width="32" height="14" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.4)" strokeWidth="1" />
          <rect x="54" y="48" width="22" height="2" rx="1" fill="rgba(137,167,255,0.6)" />
          <rect x="54" y="53" width="16" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          {/* Chat bubble left (bot response) */}
          <rect x="38" y="64" rx="8" ry="8" width="38" height="18" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.4)" strokeWidth="1" />
          <rect x="42" y="68" width="28" height="2" rx="1" fill="rgba(90,228,199,0.6)" />
          <rect x="42" y="73" width="20" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="42" y="77" width="14" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
          {/* Typing indicator */}
          <circle cx="44" cy="88" r="2" fill="rgba(90,228,199,0.5)" />
          <circle cx="52" cy="88" r="2" fill="rgba(90,228,199,0.4)" />
          <circle cx="60" cy="88" r="2" fill="rgba(90,228,199,0.3)" />
          {/* Floating icons */}
          <circle cx="14" cy="30" r="10" fill="rgba(248,195,122,0.12)" stroke="rgba(248,195,122,0.3)" strokeWidth="1" />
          <text x="14" y="34" textAnchor="middle" fill="rgba(248,195,122,0.6)" fontSize="10">$</text>
          <circle cx="106" cy="70" r="10" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.3)" strokeWidth="1" />
          <rect x="100" y="66" width="12" height="8" rx="2" fill="none" stroke="rgba(137,167,255,0.5)" strokeWidth="1" />
        </svg>
      );

    /* Analytics Products — charts + dashboard */
    case "Analytics Products":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Dashboard frame */}
          <rect x="10" y="10" rx="10" ry="10" width="100" height="70" fill="rgba(137,167,255,0.06)" stroke="rgba(137,167,255,0.35)" strokeWidth="1.5" />
          {/* Bar chart */}
          <rect x="18" y="50" width="10" height="22" rx="3" fill="rgba(137,167,255,0.5)" />
          <rect x="32" y="36" width="10" height="36" rx="3" fill="rgba(90,228,199,0.5)" />
          <rect x="46" y="44" width="10" height="28" rx="3" fill="rgba(248,195,122,0.5)" />
          <rect x="60" y="30" width="10" height="42" rx="3" fill="rgba(137,167,255,0.5)" />
          {/* Line chart */}
          <polyline points="18,26 32,20 46,24 60,16 74,22 88,14 100,18" stroke="rgba(90,228,199,0.6)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="20" r="2.5" fill="rgba(90,228,199,0.8)" />
          <circle cx="60" cy="16" r="2.5" fill="rgba(90,228,199,0.8)" />
          <circle cx="88" cy="14" r="2.5" fill="rgba(90,228,199,0.8)" />
          {/* Pie chart */}
          <circle cx="88" cy="52" r="16" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <path d="M88 52 L88 36 A16 16 0 0 1 102 58 Z" fill="rgba(137,167,255,0.4)" />
          <path d="M88 52 L102 58 A16 16 0 0 1 78 64 Z" fill="rgba(90,228,199,0.35)" />
          <path d="M88 52 L78 64 A16 16 0 0 1 88 36 Z" fill="rgba(248,195,122,0.3)" />
          {/* KPI cards at bottom */}
          <rect x="10" y="88" rx="6" ry="6" width="30" height="20" fill="rgba(255,255,255,0.08)" stroke="rgba(137,167,255,0.3)" strokeWidth="1" />
          <rect x="14" y="93" width="14" height="2.5" rx="1" fill="rgba(137,167,255,0.5)" />
          <rect x="14" y="99" width="22" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="46" y="88" rx="6" ry="6" width="30" height="20" fill="rgba(255,255,255,0.08)" stroke="rgba(90,228,199,0.3)" strokeWidth="1" />
          <rect x="50" y="93" width="14" height="2.5" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="50" y="99" width="22" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="82" y="88" rx="6" ry="6" width="30" height="20" fill="rgba(255,255,255,0.08)" stroke="rgba(248,195,122,0.3)" strokeWidth="1" />
          <rect x="86" y="93" width="14" height="2.5" rx="1" fill="rgba(248,195,122,0.5)" />
          <rect x="86" y="99" width="22" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
        </svg>
      );

    /* Cloud-Native Backend — server + cloud */
    case "Cloud-Native Backend":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cloud shape */}
          <path d="M30 50 C20 50 14 42 18 34 C22 26 32 24 38 28 C40 20 50 14 60 18 C70 14 82 20 84 32 C92 30 100 36 100 46 C100 54 94 58 86 56 L30 56 C22 58 16 54 18 48" stroke="rgba(137,167,255,0.5)" strokeWidth="2" fill="rgba(137,167,255,0.08)" strokeLinecap="round" />
          {/* Server rack */}
          <rect x="34" y="64" rx="4" ry="4" width="52" height="14" fill="rgba(90,228,199,0.12)" stroke="rgba(90,228,199,0.4)" strokeWidth="1.5" />
          <circle cx="42" cy="71" r="2" fill="rgba(90,228,199,0.7)" />
          <circle cx="50" cy="71" r="2" fill="rgba(248,195,122,0.7)" />
          <rect x="60" y="69" width="20" height="4" rx="1" fill="rgba(255,255,255,0.15)" />
          <rect x="34" y="82" rx="4" ry="4" width="52" height="14" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.35)" strokeWidth="1.5" />
          <circle cx="42" cy="89" r="2" fill="rgba(90,228,199,0.7)" />
          <circle cx="50" cy="89" r="2" fill="rgba(137,167,255,0.7)" />
          <rect x="60" y="87" width="20" height="4" rx="1" fill="rgba(255,255,255,0.15)" />
          {/* Connections from cloud to server */}
          <line x1="50" y1="56" x2="50" y2="64" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="70" y1="56" x2="70" y2="64" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="3 2" />
          {/* Floating container icons */}
          <rect x="8" y="70" rx="4" ry="4" width="18" height="14" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.35)" strokeWidth="1" />
          <rect x="11" y="74" width="6" height="2" rx="1" fill="rgba(248,195,122,0.5)" />
          <rect x="11" y="78" width="10" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="94" y="70" rx="4" ry="4" width="18" height="14" fill="rgba(137,167,255,0.1)" stroke="rgba(137,167,255,0.35)" strokeWidth="1" />
          <rect x="97" y="74" width="6" height="2" rx="1" fill="rgba(137,167,255,0.5)" />
          <rect x="97" y="78" width="10" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          {/* Kubernetes-style hexagon */}
          <polygon points="60,34 68,38 68,46 60,50 52,46 52,38" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" fill="rgba(248,195,122,0.08)" />
          <circle cx="60" cy="42" r="3" fill="rgba(248,195,122,0.4)" />
        </svg>
      );

    /* Applied ML — neural network */
    case "Applied ML":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Input layer */}
          <circle cx="20" cy="30" r="6" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          <circle cx="20" cy="55" r="6" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          <circle cx="20" cy="80" r="6" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          {/* Hidden layer 1 */}
          <circle cx="52" cy="24" r="6" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <circle cx="52" cy="48" r="6" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <circle cx="52" cy="72" r="6" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <circle cx="52" cy="94" r="6" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          {/* Hidden layer 2 */}
          <circle cx="82" cy="36" r="6" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          <circle cx="82" cy="60" r="6" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          <circle cx="82" cy="84" r="6" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          {/* Output */}
          <circle cx="108" cy="55" r="8" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          {/* Connections input→hidden1 */}
          <line x1="26" y1="30" x2="46" y2="24" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="26" y1="30" x2="46" y2="48" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="26" y1="55" x2="46" y2="48" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="26" y1="55" x2="46" y2="72" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="26" y1="80" x2="46" y2="72" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="26" y1="80" x2="46" y2="94" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Connections hidden1→hidden2 */}
          <line x1="58" y1="24" x2="76" y2="36" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="58" y1="48" x2="76" y2="36" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="58" y1="48" x2="76" y2="60" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="58" y1="72" x2="76" y2="60" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="58" y1="72" x2="76" y2="84" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="58" y1="94" x2="76" y2="84" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {/* Connections hidden2→output */}
          <line x1="88" y1="36" x2="100" y2="55" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="88" y1="60" x2="100" y2="55" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="88" y1="84" x2="100" y2="55" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          {/* Output label */}
          <rect x="90" y="72" rx="4" ry="4" width="26" height="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <rect x="94" y="76" width="12" height="2" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="94" y="81" width="18" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
        </svg>
      );

    /* Virtual Assistants — microphone + voice waves */
    case "Virtual Assistants":
      return (
        <svg className={common} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Central mic circle */}
          <circle cx="60" cy="50" r="28" fill="rgba(137,167,255,0.06)" stroke="rgba(137,167,255,0.3)" strokeWidth="1.5" />
          {/* Microphone body */}
          <rect x="53" y="34" rx="7" ry="7" width="14" height="24" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          <line x1="57" y1="40" x2="63" y2="40" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="57" y1="44" x2="63" y2="44" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          <line x1="57" y1="48" x2="63" y2="48" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          {/* Mic stand */}
          <path d="M46 56 C46 66 52 72 60 72 C68 72 74 66 74 56" stroke="rgba(137,167,255,0.4)" strokeWidth="1.5" fill="none" />
          <line x1="60" y1="72" x2="60" y2="80" stroke="rgba(137,167,255,0.4)" strokeWidth="1.5" />
          <line x1="52" y1="80" x2="68" y2="80" stroke="rgba(137,167,255,0.4)" strokeWidth="2" strokeLinecap="round" />
          {/* Sound waves */}
          <path d="M30 38 C26 44 26 56 30 62" stroke="rgba(90,228,199,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M22 32 C16 42 16 58 22 68" stroke="rgba(90,228,199,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M90 38 C94 44 94 56 90 62" stroke="rgba(90,228,199,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M98 32 C104 42 104 58 98 68" stroke="rgba(90,228,199,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Chat response bubbles */}
          <rect x="10" y="86" rx="8" ry="8" width="42" height="18" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.35)" strokeWidth="1" />
          <rect x="16" y="91" width="20" height="2" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="16" y="96" width="30" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="60" y="86" rx="8" ry="8" width="50" height="18" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.3)" strokeWidth="1" />
          <rect x="66" y="91" width="16" height="2" rx="1" fill="rgba(248,195,122,0.5)" />
          <rect x="66" y="96" width="36" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          {/* Floating dots */}
          <circle cx="14" cy="50" r="3" fill="rgba(248,195,122,0.4)" />
          <circle cx="106" cy="50" r="3" fill="rgba(248,195,122,0.4)" />
        </svg>
      );

    default:
      return null;
  }
}

interface ProjectsSectionProps {
  content: PortfolioContent;
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Case-study style work across enterprise AI, retrieval systems, automation, analytics, and backend platforms."
            description="Each project is framed around the problem, the system that was built, and the capability it unlocked."
          />
        </Reveal>

        {/* Bento grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {content.projects.map((project, index) => {
            const isFeatured = index === 0 || index === 5;
            const gradientClass = gradientClasses[index % gradientClasses.length];

            return (
              <Reveal
                key={project.title}
                delay={index * 0.04}
                className={cn(isFeatured && "md:col-span-2")}
              >
                <motion.article
                  whileHover={{ y: -8 }}
                  className="group surface-card-strong overflow-hidden rounded-[28px]"
                >
                  {/* Gradient visual with SVG illustration */}
                  <div className={cn("relative h-32 sm:h-40 overflow-hidden", gradientClass, isFeatured && "sm:h-48")}>
                    <ProjectIllustration tag={project.tag} />

                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                    {/* Tag overlay */}
                    <div className="absolute bottom-3 left-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                        <Layers3 className="h-3 w-3" />
                        {project.tag}
                      </span>
                    </div>
                  </div>

                  {/* Card content */}
                  <div className={cn("space-y-4 p-5 sm:p-6", isFeatured && "lg:flex lg:gap-8 lg:space-y-0")}>
                    <div className={cn("space-y-3", isFeatured && "lg:flex-1")}>
                      <h3 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-7 text-slate-300 line-clamp-3">{project.problem}</p>

                      {/* What I built */}
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">What I built</p>
                        <p className="mt-2 text-sm leading-7 text-slate-200">{project.built}</p>
                      </div>
                    </div>

                    <div className={cn("space-y-4", isFeatured && "lg:w-80")}>
                      {/* Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Outcome */}
                      <div className="rounded-2xl border border-[#72efcf]/16 bg-[#72efcf]/6 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-[#b4f7e9]">Outcome</p>
                        <p className="mt-2 text-sm leading-6 text-slate-200">{project.outcome}</p>
                      </div>

                      {/* Links */}
                      {project.links?.length ? (
                        <div className="flex flex-wrap gap-3">
                          {project.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full button-secondary px-4 py-2.5 text-sm text-white"
                            >
                              {link.label}
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
