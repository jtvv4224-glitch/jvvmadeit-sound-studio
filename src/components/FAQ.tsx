/**
 * FAQ = pre-handled objections. Sourced from the objections buyers actually
 * have, not just ad comments (survivorship bias — ask real customers "what
 * almost kept you from buying?" and keep updating this list).
 */
import { Headphones, Download, ShieldCheck } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Are these sounds really royalty-free?",
    a: "Yes — 100%. Use them in commercial releases, sell the beats, take placements. You keep everything you earn. No clearance, no splits, no credit required.",
  },
  {
    q: "What exactly do I get when I buy?",
    a: "An instant download of 32-bit WAV files, organized and labeled, ready to drag into any DAW — FL Studio, Ableton, Logic, whatever you run. No installs, no unlock codes.",
  },
  {
    q: "How is this different from Splice or free packs?",
    a: "Splice sounds are in a million other beats the day they drop. Every sound here was sourced, layered, and processed from scratch by JVVMADEIT and sold only on this site. If you've heard it somewhere else, it's not in these kits.",
  },
  {
    q: "Can I hear the sounds before I buy?",
    a: "Every kit page has a full demo made with the exact sounds in the kit. Press play — you'll know in thirty seconds whether it fits what you make.",
  },
  {
    q: "Why are the kits so small?",
    a: "On purpose. 800GB of samples never finished anyone's track. A few hundred sounds you actually reach for beat another folder you open once. Less scrolling, more cooking.",
  },
  {
    q: "Will this work for my genre?",
    a: "If the demo sounds like something you'd cook over, yes. The demos aren't sweetened with outside sounds — what you hear is what you get.",
  },
];

/** Risk reversal: honest guarantees for a digital product. */
const guarantees = [
  {
    icon: Headphones,
    title: "Hear it first",
    desc: "Full demos on every kit. Never buy blind.",
  },
  {
    icon: Download,
    title: "Instant delivery",
    desc: "Files in your inbox seconds after checkout.",
  },
  {
    icon: ShieldCheck,
    title: "Royalty-free forever",
    desc: "License never expires. Keep what you earn.",
  },
];

export const FAQ = () => (
  <section id="faq" className="relative py-24 md:py-32 border-t border-border grain">
    <div className="container">
      {/* Risk reversal strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 border border-border mb-20" data-reveal="up">
        {guarantees.map((g, i) => (
          <div
            key={i}
            className="flex items-start gap-4 p-6 bg-card border-b md:border-b-0 md:border-r border-border last:border-0"
          >
            <g.icon className="w-6 h-6 shrink-0" strokeWidth={1.5} />
            <div>
              <div className="font-display font-black uppercase text-sm mb-1">{g.title}</div>
              <p className="text-xs text-muted-foreground leading-relaxed">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-3xl mb-12" data-reveal="up">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
          /// 05 : Questions
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
          Before you <span className="text-stroke">ask.</span>
        </h2>
      </div>

      <Accordion type="single" collapsible className="max-w-3xl" data-reveal="up">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border-border">
            <AccordionTrigger className="text-left font-display font-black uppercase tracking-tight hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
