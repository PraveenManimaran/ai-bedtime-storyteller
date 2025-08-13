"use client";
import { useState } from "react";
import StoryForm from "@/components/StoryForm";
import StoryViewer from "@/components/StoryViewer";
import type { Story } from "@/lib/types";

export default function SiteHome() {
  const [result, setResult] = useState<Story | null>(null);
  return (
    <div className="font-sans">
      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-3xl mx-4 mt-8 md:mx-8 md:mt-12">
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1a1446] via-[#2a1f66] to-[#3b2d7e]"
          aria-hidden
        />
        {/* Stars */}
        <div
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,.8) 99%, transparent 100%),radial-gradient(1px 1px at 60% 20%, rgba(255,255,255,.7) 99%, transparent 100%),radial-gradient(1.2px 1.2px at 80% 60%, rgba(255,255,255,.8) 99%, transparent 100%),radial-gradient(1.2px 1.2px at 35% 70%, rgba(255,255,255,.75) 99%, transparent 100%),radial-gradient(1px 1px at 75% 40%, rgba(255,255,255,.65) 99%, transparent 100%)",
          }}
        />
        {/* Moon */}
        <div className="absolute right-10 top-10 size-28 md:size-36 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,rgba(255,255,255,.7)_35%,rgba(255,255,255,.2)_60%,transparent_70%)] shadow-[0_0_80px_rgba(255,255,255,.2)]" />

        <div className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 text-center">
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow">
            Create Magical Bedtime Stories with AI
          </h1>
          <p className="mt-4 text-white/80 text-base md:text-lg max-w-2xl mx-auto">
            Personalized stories for your child — safe, fun, and ready in seconds.
          </p>
          <a
            href="#generate"
            className="inline-flex items-center justify-center mt-8 rounded-full bg-[#a78bfa] hover:bg-[#9a7ff8] text-white px-6 py-3 text-sm md:text-base font-medium shadow-lg shadow-[#a78bfa]/30 transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <h2 className="text-center text-2xl md:text-3xl font-semibold text-foreground/90">
          Why Parents Love <span className="text-[#a78bfa]">DreamWeaver</span>
        </h2>
        <p className="text-center text-foreground/60 mt-2">
          Creating magical moments has never been easier
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            {
              title: "Personalized for Your Child",
              desc:
                "Every story is uniquely crafted with your child's name, age, and interests for a truly personal experience.",
              emoji: "👶",
            },
            {
              title: "Multiple Themes to Choose From",
              desc:
                "Choose from a variety of themes to suit your child's interests and age.",
              emoji: "🎨",
            },
            {
              title: "Safe & Age-Appropriate",
              desc:
                "All content is designed to be positive, safe, and perfectly suited for your child's age.",
              emoji: "🛡️",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur border border-black/[.06] dark:border-white/[.12] p-6 shadow-sm"
            >
              <div className="inline-flex items-center justify-center size-12 rounded-xl bg-gradient-to-b from-[#e9ddff] to-[#d6c5ff] text-2xl">
                <span aria-hidden>{f.emoji}</span>
              </div>
              <h3 className="mt-4 font-medium text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form */}
      <section id="generator" className="scroll-mt-24 py-16 md:py-20 bg-[#0b0b0b]">
        <div className="mx-auto max-w-3xl px-6">
          {/* Hidden anchor to preserve existing "#generate" links */}
          <div id="generate" className="sr-only" aria-hidden />
          <h2 className="text-center text-2xl md:text-3xl font-semibold text-white">
            Generate <span className="text-[#b6a4ff]">Your</span> Story
          </h2>
          <p className="text-center text-white/60 mt-2">
            Fill in the details below to create a magical story for your little one
          </p>

          <div className="mt-8 rounded-2xl bg-[#151515] text-white p-6 md:p-8 shadow-[0_10px_30px_rgba(123,97,255,.15)] border border-white/[.08]">
            <StoryForm onResult={setResult} />
            <div className="mt-6">
              <StoryViewer data={result} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b0b0b] border-t border-white/[.08]">
        <div className="mx-auto max-w-5xl px-6 py-12 text-center">
          <div className="text-xl font-semibold text-white">DreamWeaver</div>
          <p className="text-white/100 mt-1">
            Made with <span className="mx-1">❤️</span> for creating magical bedtime moments
          </p>
          <div className="mt-4" />
        </div>
      </footer>
    </div>
  );
}


