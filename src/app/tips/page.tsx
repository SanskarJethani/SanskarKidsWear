"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown, ChevronUp, Sparkles, BookOpen, AlertTriangle, ShieldCheck, HeartPulse } from "lucide-react";

interface FAQItem {
  icon: React.ReactNode;
  question: string;
  answer: string;
}

export default function TipsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqItems: FAQItem[] = [
    {
      icon: <ShieldCheck size={18} color="var(--primary)" />,
      question: "How do I maintain perfect form and safety during heavy squats?",
      answer: "Safety and form are paramount. Always brace your core before descending, push your knees outwards rather than letting them cave in, and maintain a neutral spine. Do not let your heels lift off the floor; transfer weight through the middle/heels. Consider working inside a safety rack and using a spotter if attempting maximum loads."
    },
    {
      icon: <HeartPulse size={18} color="var(--accent)" />,
      question: "What is the recommended recovery protocol after leg day?",
      answer: "Leg recovery involves multiple factors: 1) Active cooldown (5-10 minutes of low-intensity cycling). 2) Hydration replenishment (including electrolytes if sweating heavily). 3) Nutrition (high protein within 2 hours to initiate repair, alongside complex carbs). 4) Sleep (aim for 7-9 hours of restful sleep where muscle growth hormone peak occurs). Stretching or foam rolling is also beneficial to relieve myofascial tightness."
    },
    {
      icon: <BookOpen size={18} color="var(--primary)" />,
      question: "How do I calculate my daily protein and caloric targets?",
      answer: "For active lifters, a general rule of thumb is to consume 1.6 to 2.2 grams of protein per kilogram of target body weight. To build muscle, maintain a slight caloric surplus (+200-500 kcal above maintenance). For fat loss, target a deficit (-300-500 kcal). Track your meals daily using food logging apps to ensure you hit macro parameters."
    },
    {
      icon: <AlertTriangle size={18} color="var(--accent)" />,
      question: "How often should I change my training split or workout plan?",
      answer: "Consistency beats constant change. Stick to a specific training split (e.g., Push/Pull/Legs, Upper/Lower) for at least 8 to 12 weeks. This gives you enough time to execute 'Progressive Overload'—gradually increasing the weights, reps, or sets on your exercises. Only swap plans when you plateau or your fitness objectives change."
    },
    {
      icon: <ShieldCheck size={18} color="var(--primary)" />,
      question: "Is training to failure necessary for building muscle?",
      answer: "While training to absolute failure can stimulate muscle growth, doing it on every set can cause excessive central nervous system fatigue and increase injury risk. Instead, aim to perform most of your sets with 1 to 2 'Reps in Reserve' (RIR)—meaning you stop 1-2 reps before mechanical failure, only pushing the final set to limit on accessory exercises."
    }
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ padding: "60px 0 flexGrow: 1" }} className="flex-between">
        <div className="container" style={{ maxWidth: "800px" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span className="badge badge-primary" style={{ gap: "4px", marginBottom: "12px" }}>
              <Sparkles size={10} /> Expert Advice
            </span>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
              Fitness Tips & <span className="text-gradient">Safety Guides</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
              FAQ answers regarding training methods, muscle recovery protocols, and target nutrition plans.
            </p>
          </div>

          {/* Accordion Container */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div key={idx} className="glass-card" style={{
                  overflow: "hidden",
                  border: isOpen ? "1px solid var(--primary)" : "1px solid var(--surface-border)"
                }}>
                  {/* Accordion Header */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    style={{
                      width: "100%",
                      padding: "24px 30px",
                      background: "none",
                      border: "none",
                      outline: "none",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      color: "var(--text-primary)",
                      textAlign: "left"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid var(--surface-border)",
                        width: "36px",
                        height: "36px",
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        {item.icon}
                      </div>
                      <span style={{ fontSize: "1.05rem", fontWeight: 600, fontFamily: "var(--font-display)" }}>
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? <ChevronUp size={18} color="var(--primary)" /> : <ChevronDown size={18} />}
                  </button>

                  {/* Accordion Body */}
                  {isOpen && (
                    <div style={{
                      padding: "0 30px 30px 80px",
                      color: "var(--text-secondary)",
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      animation: "fadeIn 0.3s ease-out"
                    }}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
