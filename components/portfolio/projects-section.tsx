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

/* ── Inline SVG flow illustrations per project tag ── */
function ProjectIllustration({ tag, isFeatured }: { tag: string; isFeatured: boolean }) {
  const common = "absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500";

  switch (tag) {
    /* Agentic AI — full-width horizontal flow: User → Agent → Tools → LLM → Output */
    case "Agentic AI":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* User node */}
          <circle cx="50" cy="42" r="14" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.8)" strokeWidth="2" />
          <circle cx="50" cy="38" r="5" fill="rgba(137,167,255,0.6)" />
          <path d="M40 50 C40 44 60 44 60 50" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" fill="none" />
          <text x="50" y="68" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">USER</text>

          {/* Arrow 1 */}
          <line x1="68" y1="42" x2="108" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="108,38 116,42 108,46" fill="rgba(90,228,199,0.8)" />

          {/* Agent brain node */}
          <rect x="120" y="20" rx="14" ry="14" width="80" height="50" fill="rgba(90,228,199,0.12)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <circle cx="145" cy="38" r="4" fill="rgba(90,228,199,0.8)" />
          <circle cx="160" cy="32" r="3" fill="rgba(90,228,199,0.6)" />
          <circle cx="175" cy="38" r="4" fill="rgba(90,228,199,0.8)" />
          <circle cx="160" cy="48" r="3" fill="rgba(90,228,199,0.6)" />
          <line x1="145" y1="38" x2="160" y2="32" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="160" y1="32" x2="175" y2="38" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="145" y1="38" x2="160" y2="48" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="175" y1="38" x2="160" y2="48" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <text x="160" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">AGENT</text>

          {/* Arrow 2 */}
          <line x1="204" y1="42" x2="240" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="240,38 248,42 240,46" fill="rgba(248,195,122,0.8)" />

          {/* Tools cluster */}
          <rect x="252" y="14" rx="10" ry="10" width="96" height="62" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.6)" strokeWidth="2" />
          <rect x="264" y="24" rx="6" ry="6" width="30" height="18" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" />
          <rect x="268" y="29" width="14" height="2.5" rx="1" fill="rgba(248,195,122,0.7)" />
          <rect x="268" y="34" width="20" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="306" y="24" rx="6" ry="6" width="30" height="18" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.5)" strokeWidth="1.5" />
          <rect x="310" y="29" width="14" height="2.5" rx="1" fill="rgba(137,167,255,0.7)" />
          <rect x="310" y="34" width="20" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="264" y="48" rx="6" ry="6" width="30" height="18" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <rect x="268" y="53" width="14" height="2.5" rx="1" fill="rgba(90,228,199,0.7)" />
          <rect x="268" y="58" width="20" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="306" y="48" rx="6" ry="6" width="30" height="18" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" />
          <rect x="310" y="53" width="14" height="2.5" rx="1" fill="rgba(248,195,122,0.7)" />
          <rect x="310" y="58" width="20" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
          <text x="300" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">TOOLS</text>

          {/* Arrow 3 */}
          <line x1="352" y1="42" x2="388" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="388,38 396,42 388,46" fill="rgba(137,167,255,0.8)" />

          {/* LLM node */}
          <rect x="400" y="16" rx="16" ry="16" width="88" height="56" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="414" y="28" rx="4" ry="4" width="60" height="6" fill="rgba(137,167,255,0.3)" />
          <rect x="414" y="38" rx="4" ry="4" width="48" height="6" fill="rgba(137,167,255,0.25)" />
          <rect x="414" y="48" rx="4" ry="4" width="54" height="6" fill="rgba(137,167,255,0.2)" />
          <text x="444" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">LLM</text>

          {/* Arrow 4 */}
          <line x1="492" y1="42" x2="524" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="524,38 532,42 524,46" fill="rgba(90,228,199,0.8)" />

          {/* Output node */}
          <rect x="536" y="20" rx="14" ry="14" width="52" height="48" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <path d="M554 36 L558 44 L568 32" stroke="rgba(90,228,199,1)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="546" y="50" width="32" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
          <text x="562" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">OUTPUT</text>

          {/* Feedback loop arrow (bottom) */}
          <path d="M536 72 L536 100 L120 100 L120 72" stroke="rgba(248,195,122,0.4)" strokeWidth="1.5" fill="none" strokeDasharray="8 4" />
          <polygon points="116,72 120,64 124,72" fill="rgba(248,195,122,0.6)" />
          <text x="328" y="110" textAnchor="middle" fill="rgba(248,195,122,0.5)" fontSize="7" fontFamily="monospace">FEEDBACK LOOP</text>
        </svg>
      );

    /* RAG Systems — flow: Documents → Chunking → Embeddings → Vector DB → Query → Response */
    case "RAG Systems":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* Documents */}
          <rect x="12" y="18" rx="6" ry="6" width="36" height="44" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <rect x="8" y="22" rx="6" ry="6" width="36" height="44" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <rect x="16" y="30" width="22" height="2.5" rx="1" fill="rgba(255,255,255,0.5)" />
          <rect x="16" y="36" width="18" height="2" rx="1" fill="rgba(255,255,255,0.35)" />
          <rect x="16" y="42" width="24" height="2" rx="1" fill="rgba(255,255,255,0.35)" />
          <rect x="16" y="48" width="16" height="2" rx="1" fill="rgba(255,255,255,0.25)" />
          <text x="30" y="80" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DOCS</text>

          {/* Arrow */}
          <line x1="52" y1="42" x2="82" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="82,38 90,42 82,46" fill="rgba(248,195,122,0.8)" />

          {/* Chunking */}
          <rect x="94" y="18" rx="10" ry="10" width="68" height="50" fill="rgba(248,195,122,0.12)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <rect x="104" y="26" rx="4" ry="4" width="20" height="14" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.5)" strokeWidth="1" />
          <rect x="130" y="26" rx="4" ry="4" width="20" height="14" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.5)" strokeWidth="1" />
          <rect x="104" y="46" rx="4" ry="4" width="20" height="14" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.5)" strokeWidth="1" />
          <rect x="130" y="46" rx="4" ry="4" width="20" height="14" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.4)" strokeWidth="1" />
          <text x="128" y="80" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">CHUNK</text>

          {/* Arrow */}
          <line x1="166" y1="42" x2="196" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="196,38 204,42 196,46" fill="rgba(137,167,255,0.8)" />

          {/* Embeddings */}
          <rect x="208" y="16" rx="12" ry="12" width="76" height="54" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <text x="246" y="36" textAnchor="middle" fill="rgba(137,167,255,0.8)" fontSize="9" fontFamily="monospace">[0.23, 0.87</text>
          <text x="246" y="48" textAnchor="middle" fill="rgba(137,167,255,0.6)" fontSize="9" fontFamily="monospace"> 0.41, 0.95]</text>
          <text x="246" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">EMBED</text>

          {/* Arrow */}
          <line x1="288" y1="42" x2="318" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="318,38 326,42 318,46" fill="rgba(90,228,199,0.8)" />

          {/* Vector DB */}
          <rect x="330" y="12" rx="14" ry="14" width="80" height="62" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <circle cx="352" cy="32" r="4" fill="rgba(137,167,255,0.8)" />
          <circle cx="372" cy="26" r="3.5" fill="rgba(90,228,199,0.8)" />
          <circle cx="392" cy="34" r="4" fill="rgba(248,195,122,0.8)" />
          <circle cx="356" cy="50" r="3" fill="rgba(248,195,122,0.7)" />
          <circle cx="376" cy="54" r="4" fill="rgba(137,167,255,0.7)" />
          <circle cx="394" cy="48" r="3.5" fill="rgba(90,228,199,0.7)" />
          <circle cx="366" cy="40" r="3" fill="rgba(90,228,199,0.6)" />
          <line x1="352" y1="32" x2="372" y2="26" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1="372" y1="26" x2="392" y2="34" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1="376" y1="54" x2="394" y2="48" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1="356" y1="50" x2="376" y2="54" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="370" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">VECTOR DB</text>

          {/* Arrow */}
          <line x1="414" y1="42" x2="444" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="444,38 452,42 444,46" fill="rgba(248,195,122,0.8)" />

          {/* Query + Retrieval */}
          <circle cx="480" cy="42" r="26" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <circle cx="474" cy="38" r="12" stroke="rgba(248,195,122,0.7)" strokeWidth="2" fill="none" />
          <line x1="483" y1="47" x2="494" y2="58" stroke="rgba(248,195,122,0.8)" strokeWidth="3" strokeLinecap="round" />
          <text x="480" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">RETRIEVE</text>

          {/* Arrow */}
          <line x1="508" y1="42" x2="534" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="534,38 542,42 534,46" fill="rgba(90,228,199,0.8)" />

          {/* Response */}
          <rect x="546" y="18" rx="12" ry="12" width="48" height="50" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.8)" strokeWidth="2" />
          <rect x="554" y="28" width="32" height="3" rx="1.5" fill="rgba(90,228,199,0.7)" />
          <rect x="554" y="36" width="26" height="2.5" rx="1" fill="rgba(255,255,255,0.4)" />
          <rect x="554" y="43" width="30" height="2.5" rx="1" fill="rgba(255,255,255,0.35)" />
          <rect x="554" y="50" width="22" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <text x="570" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">ANSWER</text>

          {/* Top label bar */}
          <text x="300" y="108" textAnchor="middle" fill="rgba(90,228,199,0.4)" fontSize="8" fontFamily="monospace">RETRIEVAL-AUGMENTED GENERATION PIPELINE</text>
        </svg>
      );

    /* Automation — flow: Trigger → Conditions → Actions → Integrations → Output */
    case "Automation":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* Trigger */}
          <rect x="16" y="20" rx="12" ry="12" width="70" height="50" fill="rgba(248,195,122,0.12)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <polygon points="40,32 56,44 40,56" fill="rgba(248,195,122,0.7)" stroke="rgba(248,195,122,0.9)" strokeWidth="1.5" />
          <text x="51" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">TRIGGER</text>

          {/* Arrow */}
          <line x1="90" y1="44" x2="120" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="120,40 128,44 120,48" fill="rgba(90,228,199,0.8)" />

          {/* Condition diamond */}
          <polygon points="170,14 210,44 170,74 130,44" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <text x="170" y="41" textAnchor="middle" fill="rgba(90,228,199,0.8)" fontSize="9" fontFamily="monospace">IF</text>
          <text x="170" y="52" textAnchor="middle" fill="rgba(90,228,199,0.6)" fontSize="7" fontFamily="monospace">condition</text>
          <text x="170" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DECIDE</text>

          {/* Arrow */}
          <line x1="214" y1="44" x2="244" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="244,40 252,44 244,48" fill="rgba(137,167,255,0.8)" />

          {/* Parallel actions */}
          <rect x="256" y="8" rx="10" ry="10" width="100" height="80" fill="rgba(137,167,255,0.08)" stroke="rgba(137,167,255,0.6)" strokeWidth="2" />
          <rect x="268" y="18" rx="6" ry="6" width="76" height="18" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.5)" strokeWidth="1.5" />
          <circle cx="278" cy="27" r="4" fill="rgba(137,167,255,0.7)" />
          <rect x="286" y="24" width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
          <rect x="268" y="42" rx="6" ry="6" width="76" height="18" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <circle cx="278" cy="51" r="4" fill="rgba(90,228,199,0.7)" />
          <rect x="286" y="48" width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
          <rect x="268" y="66" rx="6" ry="6" width="76" height="18" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" />
          <circle cx="278" cy="75" r="4" fill="rgba(248,195,122,0.7)" />
          <rect x="286" y="72" width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
          <text x="306" y="100" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">ACTIONS</text>

          {/* Arrow */}
          <line x1="360" y1="44" x2="390" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="390,40 398,44 390,48" fill="rgba(248,195,122,0.8)" />

          {/* Integrations */}
          <rect x="402" y="14" rx="12" ry="12" width="90" height="62" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.6)" strokeWidth="2" />
          <circle cx="426" cy="34" r="10" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          <rect x="420" y="30" width="12" height="8" rx="2" fill="none" stroke="rgba(248,195,122,0.7)" strokeWidth="1.5" />
          <circle cx="462" cy="34" r="10" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          <rect x="457" y="30" width="10" height="8" rx="1" fill="rgba(137,167,255,0.6)" />
          <circle cx="444" cy="56" r="10" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <path d="M438 56 L444 50 L450 56 L444 62 Z" fill="rgba(90,228,199,0.6)" />
          <text x="447" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">INTEGRATE</text>

          {/* Arrow */}
          <line x1="496" y1="44" x2="524" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 4" />
          <polygon points="524,40 532,44 524,48" fill="rgba(90,228,199,0.8)" />

          {/* Output/Success */}
          <circle cx="562" cy="44" r="26" fill="rgba(90,228,199,0.12)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <path d="M550 44 L558 52 L574 36" stroke="rgba(90,228,199,1)" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="562" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DONE</text>

          <text x="300" y="112" textAnchor="middle" fill="rgba(248,195,122,0.4)" fontSize="8" fontFamily="monospace">WORKFLOW AUTOMATION PIPELINE</text>
        </svg>
      );

    /* Conversational Commerce — flow: User Message → NLU → Intent → Dialog → API → Response */
    case "Conversational Commerce":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* User message */}
          <rect x="14" y="16" rx="14" ry="14" width="68" height="54" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="24" y="28" rx="8" ry="8" width="48" height="12" fill="rgba(137,167,255,0.25)" stroke="rgba(137,167,255,0.5)" strokeWidth="1" />
          <rect x="28" y="32" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.5)" />
          <rect x="24" y="46" rx="8" ry="8" width="36" height="12" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.4)" strokeWidth="1" />
          <rect x="28" y="50" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
          <text x="48" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">MESSAGE</text>

          {/* Arrow */}
          <line x1="86" y1="42" x2="114" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="114,38 122,42 114,46" fill="rgba(90,228,199,0.8)" />

          {/* NLU processing */}
          <rect x="126" y="16" rx="12" ry="12" width="78" height="54" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <rect x="136" y="26" width="56" height="3" rx="1.5" fill="rgba(90,228,199,0.6)" />
          <rect x="136" y="34" width="40" height="2.5" rx="1" fill="rgba(90,228,199,0.4)" />
          <rect x="136" y="42" width="50" height="2.5" rx="1" fill="rgba(90,228,199,0.5)" />
          <rect x="136" y="50" width="34" height="2.5" rx="1" fill="rgba(90,228,199,0.3)" />
          <text x="165" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">NLU</text>

          {/* Arrow */}
          <line x1="208" y1="42" x2="236" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="236,38 244,42 236,46" fill="rgba(248,195,122,0.8)" />

          {/* Intent routing */}
          <polygon points="290,10 334,42 290,74 246,42" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <text x="290" y="38" textAnchor="middle" fill="rgba(248,195,122,0.8)" fontSize="9" fontFamily="monospace">INTENT</text>
          <text x="290" y="50" textAnchor="middle" fill="rgba(248,195,122,0.6)" fontSize="7" fontFamily="monospace">routing</text>
          <text x="290" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">CLASSIFY</text>

          {/* Arrow */}
          <line x1="338" y1="42" x2="366" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="366,38 374,42 366,46" fill="rgba(137,167,255,0.8)" />

          {/* Dialog Manager */}
          <rect x="378" y="12" rx="14" ry="14" width="82" height="62" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <circle cx="400" cy="34" r="6" fill="rgba(137,167,255,0.3)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          <circle cx="420" cy="28" r="5" fill="rgba(90,228,199,0.3)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <circle cx="440" cy="36" r="6" fill="rgba(248,195,122,0.3)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          <line x1="406" y1="34" x2="415" y2="28" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <line x1="425" y1="28" x2="434" y2="36" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <rect x="392" y="50" width="54" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
          <rect x="392" y="58" width="40" height="2.5" rx="1" fill="rgba(255,255,255,0.2)" />
          <text x="419" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DIALOG</text>

          {/* Arrow */}
          <line x1="464" y1="42" x2="492" y2="42" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="492,38 500,42 492,46" fill="rgba(90,228,199,0.8)" />

          {/* Bot Response */}
          <rect x="504" y="14" rx="14" ry="14" width="82" height="58" fill="rgba(90,228,199,0.12)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <rect x="516" y="24" rx="8" ry="8" width="58" height="14" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.5)" strokeWidth="1" />
          <rect x="520" y="28" width="40" height="3" rx="1.5" fill="rgba(90,228,199,0.7)" />
          <rect x="516" y="44" rx="6" ry="6" width="42" height="14" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.4)" strokeWidth="1" />
          <rect x="520" y="48" width="28" height="3" rx="1.5" fill="rgba(248,195,122,0.6)" />
          <text x="545" y="84" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">RESPOND</text>

          <text x="300" y="110" textAnchor="middle" fill="rgba(137,167,255,0.4)" fontSize="8" fontFamily="monospace">CONVERSATIONAL AI FLOW</text>
        </svg>
      );

    /* Analytics Products — flow: Data Sources → ETL → Warehouse → Analytics → Visualize → Insights */
    case "Analytics Products":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* Data Sources */}
          <rect x="10" y="14" rx="10" ry="10" width="72" height="62" fill="rgba(137,167,255,0.1)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="20" y="22" rx="4" ry="4" width="24" height="10" fill="rgba(137,167,255,0.25)" stroke="rgba(137,167,255,0.5)" strokeWidth="1" />
          <rect x="50" y="22" rx="4" ry="4" width="24" height="10" fill="rgba(90,228,199,0.25)" stroke="rgba(90,228,199,0.5)" strokeWidth="1" />
          <rect x="20" y="38" rx="4" ry="4" width="24" height="10" fill="rgba(248,195,122,0.25)" stroke="rgba(248,195,122,0.5)" strokeWidth="1" />
          <rect x="50" y="38" rx="4" ry="4" width="24" height="10" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.4)" strokeWidth="1" />
          <rect x="20" y="54" rx="4" ry="4" width="54" height="10" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.4)" strokeWidth="1" />
          <text x="46" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">SOURCES</text>

          {/* Arrow */}
          <line x1="86" y1="44" x2="114" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="114,40 122,44 114,48" fill="rgba(248,195,122,0.8)" />

          {/* ETL / Transform */}
          <rect x="126" y="16" rx="12" ry="12" width="74" height="56" fill="rgba(248,195,122,0.12)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <path d="M146 32 L160 32 L174 44 L160 56 L146 56 L160 44 Z" fill="rgba(248,195,122,0.25)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          <text x="163" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">TRANSFORM</text>

          {/* Arrow */}
          <line x1="204" y1="44" x2="232" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="232,40 240,44 232,48" fill="rgba(90,228,199,0.8)" />

          {/* Data Warehouse */}
          <rect x="244" y="12" rx="14" ry="14" width="80" height="64" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <ellipse cx="284" cy="28" rx="28" ry="8" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <path d="M256 28 L256 56 C256 62 270 66 284 66 C298 66 312 62 312 56 L312 28" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" fill="none" />
          <ellipse cx="284" cy="42" rx="28" ry="6" fill="none" stroke="rgba(90,228,199,0.3)" strokeWidth="1" />
          <ellipse cx="284" cy="56" rx="28" ry="6" fill="none" stroke="rgba(90,228,199,0.3)" strokeWidth="1" />
          <text x="284" y="88" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">WAREHOUSE</text>

          {/* Arrow */}
          <line x1="328" y1="44" x2="358" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="358,40 366,44 358,48" fill="rgba(137,167,255,0.8)" />

          {/* Analytics Engine */}
          <rect x="370" y="14" rx="12" ry="12" width="80" height="60" fill="rgba(137,167,255,0.1)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="382" y="44" width="10" height="22" rx="3" fill="rgba(137,167,255,0.6)" />
          <rect x="396" y="32" width="10" height="34" rx="3" fill="rgba(90,228,199,0.6)" />
          <rect x="410" y="38" width="10" height="28" rx="3" fill="rgba(248,195,122,0.6)" />
          <rect x="424" y="26" width="10" height="40" rx="3" fill="rgba(137,167,255,0.6)" />
          <polyline points="387,40 401,28 415,34 429,22" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <text x="410" y="86" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">ANALYZE</text>

          {/* Arrow */}
          <line x1="454" y1="44" x2="482" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="482,40 490,44 482,48" fill="rgba(248,195,122,0.8)" />

          {/* Dashboard / Insights */}
          <rect x="494" y="10" rx="14" ry="14" width="96" height="68" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.6)" strokeWidth="2" />
          {/* Mini pie */}
          <circle cx="520" cy="36" r="12" fill="rgba(255,255,255,0.05)" />
          <path d="M520 36 L520 24 A12 12 0 0 1 530 44 Z" fill="rgba(137,167,255,0.5)" />
          <path d="M520 36 L530 44 A12 12 0 0 1 510 44 Z" fill="rgba(90,228,199,0.5)" />
          <path d="M520 36 L510 44 A12 12 0 0 1 520 24 Z" fill="rgba(248,195,122,0.4)" />
          {/* KPI values */}
          <rect x="542" y="24" width="38" height="4" rx="2" fill="rgba(90,228,199,0.6)" />
          <rect x="542" y="32" width="28" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
          <rect x="542" y="40" width="34" height="4" rx="2" fill="rgba(137,167,255,0.6)" />
          <rect x="542" y="48" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
          <rect x="506" y="56" width="74" height="4" rx="2" fill="rgba(248,195,122,0.4)" />
          <rect x="506" y="64" width="56" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
          <text x="542" y="92" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DASHBOARD</text>

          <text x="300" y="108" textAnchor="middle" fill="rgba(137,167,255,0.4)" fontSize="8" fontFamily="monospace">DATA ANALYTICS PIPELINE</text>
        </svg>
      );

    /* Cloud-Native Backend — flow: Client → API Gateway → Microservices → DB → Deploy */
    case "Cloud-Native Backend":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* Client */}
          <rect x="14" y="18" rx="10" ry="10" width="60" height="52" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="24" y="26" rx="4" ry="4" width="40" height="28" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.4)" strokeWidth="1" />
          <rect x="28" y="30" width="32" height="3" rx="1.5" fill="rgba(137,167,255,0.6)" />
          <rect x="28" y="37" width="24" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="28" y="43" width="28" height="2.5" rx="1" fill="rgba(255,255,255,0.25)" />
          <text x="44" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">CLIENT</text>

          {/* Arrow */}
          <line x1="78" y1="44" x2="106" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="106,40 114,44 106,48" fill="rgba(90,228,199,0.8)" />

          {/* API Gateway */}
          <rect x="118" y="14" rx="12" ry="12" width="76" height="58" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <rect x="128" y="24" width="56" height="5" rx="2.5" fill="rgba(90,228,199,0.5)" />
          <rect x="128" y="34" width="56" height="3" rx="1.5" fill="rgba(90,228,199,0.3)" />
          <rect x="128" y="42" width="56" height="3" rx="1.5" fill="rgba(90,228,199,0.3)" />
          <rect x="128" y="50" width="40" height="3" rx="1.5" fill="rgba(90,228,199,0.25)" />
          <rect x="128" y="58" width="48" height="3" rx="1.5" fill="rgba(90,228,199,0.2)" />
          <text x="156" y="86" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">API GATEWAY</text>

          {/* Arrow */}
          <line x1="198" y1="44" x2="226" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="226,40 234,44 226,48" fill="rgba(248,195,122,0.8)" />

          {/* Microservices */}
          <rect x="238" y="6" rx="12" ry="12" width="108" height="78" fill="rgba(248,195,122,0.08)" stroke="rgba(248,195,122,0.6)" strokeWidth="2" />
          <rect x="250" y="14" rx="8" ry="8" width="36" height="24" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.5)" strokeWidth="1.5" />
          <rect x="256" y="20" width="22" height="3" rx="1.5" fill="rgba(137,167,255,0.6)" />
          <rect x="256" y="28" width="18" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="298" y="14" rx="8" ry="8" width="36" height="24" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <rect x="304" y="20" width="22" height="3" rx="1.5" fill="rgba(90,228,199,0.6)" />
          <rect x="304" y="28" width="18" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="250" y="46" rx="8" ry="8" width="36" height="24" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" />
          <rect x="256" y="52" width="22" height="3" rx="1.5" fill="rgba(248,195,122,0.6)" />
          <rect x="256" y="60" width="18" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="298" y="46" rx="8" ry="8" width="36" height="24" fill="rgba(137,167,255,0.15)" stroke="rgba(137,167,255,0.4)" strokeWidth="1.5" />
          <rect x="304" y="52" width="22" height="3" rx="1.5" fill="rgba(137,167,255,0.5)" />
          <rect x="304" y="60" width="18" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <text x="292" y="96" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">MICROSERVICES</text>

          {/* Arrow */}
          <line x1="350" y1="44" x2="378" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="378,40 386,44 378,48" fill="rgba(90,228,199,0.8)" />

          {/* Database */}
          <rect x="390" y="12" rx="14" ry="14" width="72" height="66" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <ellipse cx="426" cy="28" rx="24" ry="8" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <path d="M402 28 L402 58 C402 64 414 68 426 68 C438 68 450 64 450 58 L450 28" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" fill="none" />
          <ellipse cx="426" cy="42" rx="24" ry="6" fill="none" stroke="rgba(90,228,199,0.35)" strokeWidth="1" />
          <ellipse cx="426" cy="54" rx="24" ry="6" fill="none" stroke="rgba(90,228,199,0.3)" strokeWidth="1" />
          <text x="426" y="92" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DATABASE</text>

          {/* Arrow */}
          <line x1="466" y1="44" x2="494" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="494,40 502,44 494,48" fill="rgba(137,167,255,0.8)" />

          {/* Cloud Deploy */}
          <rect x="506" y="10" rx="14" ry="14" width="82" height="70" fill="rgba(137,167,255,0.1)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <path d="M528 40 C522 40 518 34 520 28 C522 22 530 20 534 24 C536 18 542 14 550 16 C556 14 564 18 565 26 C570 24 576 28 576 34 C576 40 572 42 568 42 L528 42" stroke="rgba(137,167,255,0.7)" strokeWidth="2" fill="rgba(137,167,255,0.15)" />
          <path d="M540 52 L548 60 L560 48" stroke="rgba(90,228,199,0.9)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="522" y="66" width="48" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
          <text x="547" y="92" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DEPLOY</text>

          <text x="300" y="108" textAnchor="middle" fill="rgba(90,228,199,0.4)" fontSize="8" fontFamily="monospace">CLOUD-NATIVE ARCHITECTURE</text>
        </svg>
      );

    /* Applied ML — flow: Data → Preprocess → Train → Evaluate → Deploy → Predict */
    case "Applied ML":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* Raw Data */}
          <rect x="14" y="18" rx="10" ry="10" width="64" height="52" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="22" y="26" width="48" height="3" rx="1.5" fill="rgba(137,167,255,0.6)" />
          <rect x="22" y="33" width="36" height="2.5" rx="1" fill="rgba(137,167,255,0.4)" />
          <rect x="22" y="39" width="44" height="2.5" rx="1" fill="rgba(137,167,255,0.4)" />
          <rect x="22" y="45" width="30" height="2.5" rx="1" fill="rgba(137,167,255,0.35)" />
          <rect x="22" y="51" width="40" height="2.5" rx="1" fill="rgba(137,167,255,0.3)" />
          <rect x="22" y="57" width="48" height="2.5" rx="1" fill="rgba(137,167,255,0.25)" />
          <text x="46" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DATA</text>

          {/* Arrow */}
          <line x1="82" y1="44" x2="108" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="108,40 116,44 108,48" fill="rgba(248,195,122,0.8)" />

          {/* Preprocess */}
          <rect x="120" y="16" rx="12" ry="12" width="70" height="54" fill="rgba(248,195,122,0.12)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <path d="M140 30 L170 30 L170 56 L140 56 Z" fill="none" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" />
          <line x1="140" y1="38" x2="170" y2="38" stroke="rgba(248,195,122,0.4)" strokeWidth="1" />
          <line x1="140" y1="46" x2="170" y2="46" stroke="rgba(248,195,122,0.4)" strokeWidth="1" />
          <line x1="152" y1="30" x2="152" y2="56" stroke="rgba(248,195,122,0.4)" strokeWidth="1" />
          <circle cx="146" cy="34" r="2" fill="rgba(248,195,122,0.7)" />
          <circle cx="161" cy="42" r="2" fill="rgba(90,228,199,0.7)" />
          <circle cx="146" cy="50" r="2" fill="rgba(137,167,255,0.7)" />
          <text x="155" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">PREPROCESS</text>

          {/* Arrow */}
          <line x1="194" y1="44" x2="222" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="222,40 230,44 222,48" fill="rgba(90,228,199,0.8)" />

          {/* Train — neural network */}
          <rect x="234" y="10" rx="14" ry="14" width="100" height="70" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          {/* Input nodes */}
          <circle cx="254" cy="28" r="5" fill="rgba(137,167,255,0.4)" stroke="rgba(137,167,255,0.7)" strokeWidth="1.5" />
          <circle cx="254" cy="46" r="5" fill="rgba(137,167,255,0.4)" stroke="rgba(137,167,255,0.7)" strokeWidth="1.5" />
          <circle cx="254" cy="64" r="5" fill="rgba(137,167,255,0.4)" stroke="rgba(137,167,255,0.7)" strokeWidth="1.5" />
          {/* Hidden nodes */}
          <circle cx="284" cy="22" r="5" fill="rgba(90,228,199,0.4)" stroke="rgba(90,228,199,0.7)" strokeWidth="1.5" />
          <circle cx="284" cy="40" r="5" fill="rgba(90,228,199,0.4)" stroke="rgba(90,228,199,0.7)" strokeWidth="1.5" />
          <circle cx="284" cy="58" r="5" fill="rgba(90,228,199,0.4)" stroke="rgba(90,228,199,0.7)" strokeWidth="1.5" />
          <circle cx="284" cy="72" r="4" fill="rgba(90,228,199,0.3)" stroke="rgba(90,228,199,0.5)" strokeWidth="1" />
          {/* Output nodes */}
          <circle cx="314" cy="34" r="6" fill="rgba(248,195,122,0.4)" stroke="rgba(248,195,122,0.7)" strokeWidth="1.5" />
          <circle cx="314" cy="56" r="6" fill="rgba(248,195,122,0.4)" stroke="rgba(248,195,122,0.7)" strokeWidth="1.5" />
          {/* Connections */}
          <line x1="259" y1="28" x2="279" y2="22" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="259" y1="28" x2="279" y2="40" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="259" y1="46" x2="279" y2="40" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1="259" y1="46" x2="279" y2="58" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="259" y1="64" x2="279" y2="58" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1="259" y1="64" x2="279" y2="72" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="289" y1="22" x2="308" y2="34" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="289" y1="40" x2="308" y2="34" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1="289" y1="58" x2="308" y2="56" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="289" y1="72" x2="308" y2="56" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <text x="284" y="94" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">TRAIN</text>

          {/* Arrow */}
          <line x1="338" y1="44" x2="366" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="366,40 374,44 366,48" fill="rgba(137,167,255,0.8)" />

          {/* Evaluate */}
          <rect x="378" y="14" rx="12" ry="12" width="80" height="60" fill="rgba(137,167,255,0.1)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <polyline points="392,58 404,42 416,50 428,28 440,36" stroke="rgba(90,228,199,0.7)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="404" cy="42" r="3" fill="rgba(90,228,199,0.8)" />
          <circle cx="428" cy="28" r="3" fill="rgba(90,228,199,0.8)" />
          <rect x="392" y="62" width="44" height="3" rx="1.5" fill="rgba(137,167,255,0.5)" />
          <text x="418" y="86" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">EVALUATE</text>

          {/* Arrow */}
          <line x1="462" y1="44" x2="490" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="490,40 498,44 490,48" fill="rgba(248,195,122,0.8)" />

          {/* Predict / Deploy */}
          <rect x="502" y="12" rx="14" ry="14" width="86" height="66" fill="rgba(248,195,122,0.1)" stroke="rgba(248,195,122,0.6)" strokeWidth="2" />
          <rect x="514" y="22" rx="8" ry="8" width="62" height="18" fill="rgba(90,228,199,0.15)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <rect x="520" y="28" width="48" height="3" rx="1.5" fill="rgba(90,228,199,0.6)" />
          <rect x="520" y="34" width="36" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="514" y="48" rx="8" ry="8" width="62" height="18" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.5)" strokeWidth="1.5" />
          <rect x="520" y="54" width="48" height="3" rx="1.5" fill="rgba(248,195,122,0.6)" />
          <rect x="520" y="60" width="30" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <text x="545" y="92" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">PREDICT</text>

          <text x="300" y="108" textAnchor="middle" fill="rgba(248,195,122,0.4)" fontSize="8" fontFamily="monospace">ML MODEL LIFECYCLE</text>
        </svg>
      );

    /* Virtual Assistants — flow: Voice/Text → ASR → NLU → Dialog → TTS → Response */
    case "Virtual Assistants":
      return (
        <svg className={common} viewBox="0 0 600 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          {/* Voice Input */}
          <rect x="14" y="16" rx="14" ry="14" width="66" height="56" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          <rect x="32" y="24" rx="6" ry="6" width="14" height="22" fill="rgba(137,167,255,0.25)" stroke="rgba(137,167,255,0.7)" strokeWidth="1.5" />
          <line x1="36" y1="30" x2="42" y2="30" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="36" y1="34" x2="42" y2="34" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="36" y1="38" x2="42" y2="38" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <path d="M28 46 C28 54 34 58 39 58 C44 58 50 54 50 46" stroke="rgba(137,167,255,0.5)" strokeWidth="1.5" fill="none" />
          <line x1="39" y1="58" x2="39" y2="64" stroke="rgba(137,167,255,0.5)" strokeWidth="1.5" />
          {/* Sound waves */}
          <path d="M56 30 C60 36 60 46 56 52" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M62 24 C68 34 68 48 62 58" stroke="rgba(90,228,199,0.4)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <text x="47" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">INPUT</text>

          {/* Arrow */}
          <line x1="84" y1="44" x2="112" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="112,40 120,44 112,48" fill="rgba(90,228,199,0.8)" />

          {/* ASR / Speech Recognition */}
          <rect x="124" y="16" rx="12" ry="12" width="72" height="54" fill="rgba(90,228,199,0.1)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          <path d="M140 30 L145 22 L150 36 L155 28 L160 40 L165 24 L170 34 L175 30 L180 38" stroke="rgba(90,228,199,0.7)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="138" y="48" width="44" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
          <rect x="138" y="56" width="32" height="2.5" rx="1" fill="rgba(255,255,255,0.3)" />
          <text x="160" y="82" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">RECOGNIZE</text>

          {/* Arrow */}
          <line x1="200" y1="44" x2="228" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="228,40 236,44 228,48" fill="rgba(248,195,122,0.8)" />

          {/* NLU / Understanding */}
          <rect x="240" y="12" rx="12" ry="12" width="80" height="62" fill="rgba(248,195,122,0.12)" stroke="rgba(248,195,122,0.7)" strokeWidth="2" />
          <rect x="252" y="22" rx="6" ry="6" width="56" height="14" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.5)" strokeWidth="1" />
          <rect x="258" y="26" width="36" height="3" rx="1.5" fill="rgba(248,195,122,0.7)" />
          <rect x="258" y="32" width="24" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="252" y="42" rx="6" ry="6" width="26" height="10" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.4)" strokeWidth="1" />
          <rect x="282" y="42" rx="6" ry="6" width="26" height="10" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.4)" strokeWidth="1" />
          <rect x="252" y="58" rx="6" ry="6" width="56" height="10" fill="rgba(248,195,122,0.15)" stroke="rgba(248,195,122,0.4)" strokeWidth="1" />
          <text x="280" y="86" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">UNDERSTAND</text>

          {/* Arrow */}
          <line x1="324" y1="44" x2="352" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="352,40 360,44 352,48" fill="rgba(137,167,255,0.8)" />

          {/* Dialog Manager */}
          <rect x="364" y="12" rx="14" ry="14" width="84" height="64" fill="rgba(137,167,255,0.12)" stroke="rgba(137,167,255,0.7)" strokeWidth="2" />
          {/* State machine nodes */}
          <circle cx="388" cy="32" r="8" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.6)" strokeWidth="1.5" />
          <circle cx="420" cy="26" r="7" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.6)" strokeWidth="1.5" />
          <circle cx="430" cy="48" r="8" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.6)" strokeWidth="1.5" />
          <circle cx="394" cy="56" r="6" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.5)" strokeWidth="1" />
          <path d="M396 32 L413 26" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <path d="M427 26 L430 40" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          <path d="M422 48 L400 56" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <path d="M388 40 L394 50" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <text x="406" y="86" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">DIALOG</text>

          {/* Arrow */}
          <line x1="452" y1="44" x2="480" y2="44" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="5 3" />
          <polygon points="480,40 488,44 480,48" fill="rgba(90,228,199,0.8)" />

          {/* Response / TTS */}
          <rect x="492" y="12" rx="14" ry="14" width="96" height="66" fill="rgba(90,228,199,0.12)" stroke="rgba(90,228,199,0.7)" strokeWidth="2" />
          {/* Chat bubble response */}
          <rect x="504" y="22" rx="10" ry="10" width="72" height="20" fill="rgba(90,228,199,0.2)" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" />
          <rect x="512" y="28" width="48" height="3" rx="1.5" fill="rgba(90,228,199,0.7)" />
          <rect x="512" y="34" width="36" height="2.5" rx="1" fill="rgba(255,255,255,0.4)" />
          {/* Action buttons */}
          <rect x="504" y="48" rx="6" ry="6" width="32" height="12" fill="rgba(248,195,122,0.2)" stroke="rgba(248,195,122,0.5)" strokeWidth="1" />
          <rect x="508" y="52" width="20" height="3" rx="1.5" fill="rgba(248,195,122,0.7)" />
          <rect x="542" y="48" rx="6" ry="6" width="32" height="12" fill="rgba(137,167,255,0.2)" stroke="rgba(137,167,255,0.5)" strokeWidth="1" />
          <rect x="546" y="52" width="20" height="3" rx="1.5" fill="rgba(137,167,255,0.7)" />
          {/* Speaker wave */}
          <path d="M516 66 L520 62 L524 66" stroke="rgba(90,228,199,0.5)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <rect x="530" y="64" width="36" height="3" rx="1.5" fill="rgba(255,255,255,0.3)" />
          <text x="540" y="90" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">RESPOND</text>

          <text x="300" y="108" textAnchor="middle" fill="rgba(90,228,199,0.4)" fontSize="8" fontFamily="monospace">VIRTUAL ASSISTANT PIPELINE</text>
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
                    <ProjectIllustration tag={project.tag} isFeatured={isFeatured} />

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
