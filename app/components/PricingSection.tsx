"use client";

import { useState } from "react";
import Link from "next/link";
import { pricingPlan, faqs } from "@/app/data/pricing";

export function PricingSection() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <section className="relative py-20 px-6 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow via-neon-magenta to-neon-cyan mb-4">
            PLANES Y PRECIOS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-neon-yellow to-transparent mx-auto opacity-60"></div>
        </div>

        {/* Pricing Card */}
        <div className="max-w-2xl mx-auto mb-20">
          <div className="relative border-2 border-neon-cyan/60 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-12 hover:border-neon-cyan/100 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,245,255,0.3)]">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-3 border-l-3 border-neon-yellow"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-3 border-r-3 border-neon-magenta"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-3 border-l-3 border-neon-green"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-3 border-r-3 border-neon-cyan"></div>

            {/* Label */}
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-neon-cyan/20 border border-neon-cyan text-neon-cyan font-bold text-xs uppercase tracking-widest">
                {pricingPlan.label}
              </span>
            </div>

            {/* Plan Name */}
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 font-pixel">
              {pricingPlan.name}
            </h3>

            {/* Price */}
            <div className="mb-6">
              <span className="text-6xl font-bold text-neon-yellow">$</span>
              <span className="text-7xl font-bold text-neon-cyan">{pricingPlan.price}</span>
              <span className="text-gray-400 ml-4 uppercase text-sm font-pixel">
                {pricingPlan.period}
              </span>
            </div>

            {/* Tagline */}
            <p className="text-gray-300 mb-8 text-lg">{pricingPlan.tagline}</p>

            {/* Features List */}
            <div className="mb-8 space-y-4 pb-8 border-b border-neon-cyan/20">
              {pricingPlan.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-neon-green font-bold text-lg flex-shrink-0 mt-1">
                    ✓
                  </span>
                  <span className="text-gray-200">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/auth"
              className="block w-full py-4 px-6 text-center bg-gradient-to-r from-neon-magenta via-neon-yellow to-neon-cyan text-black font-bold font-pixel text-sm uppercase tracking-wider hover:shadow-[0_0_30px_rgba(255,0,110,0.4)] transition-all duration-200 transform hover:scale-105"
            >
              {pricingPlan.cta}
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Preguntas Frecuentes</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent mx-auto opacity-60"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-neon-magenta/30 hover:border-neon-magenta/60 transition-all duration-300 bg-slate-950/40 hover:bg-slate-950/70"
              >
                {/* Question */}
                <button
                  onClick={() =>
                    setExpandedFaq(expandedFaq === index ? null : index)
                  }
                  className="w-full p-6 flex items-center justify-between hover:bg-slate-900/50 transition-colors text-left"
                >
                  <h4 className="text-lg font-bold text-white pr-4 font-pixel uppercase tracking-wide">
                    {faq.question}
                  </h4>
                  <span
                    className={`text-neon-magenta text-2xl flex-shrink-0 transition-transform duration-300 ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {/* Answer */}
                {expandedFaq === index && (
                  <div className="px-6 pb-6 border-t border-neon-magenta/20 text-gray-300 leading-relaxed animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
