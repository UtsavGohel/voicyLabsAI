"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@clerk/nextjs";
import {
  Mic2,
  Wand2,
  Globe2,
  ChevronRight,
  Play,
  Volume2,
  Layers,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="VoicyLabsAI logo"
            width={32}
            height={32}
          />
          <span className="text-[17px] font-semibold tracking-tight text-foreground">
            VoicyLabs
            <span className="text-muted-foreground font-normal">AI</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden items-center gap-7 md:flex">
          <a
            href="#features"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            How it works
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <Link href="/text-to-speech">
              <Button size="sm" className="text-sm font-medium">
                Go to app
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/sign-in">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-sm font-medium"
                >
                  Sign in
                </Button>
              </Link>
              <Link href="/sign-in">
                <Button size="sm" className="text-sm font-medium">
                  Get started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-100 via-fuchsia-50 to-transparent opacity-60 blur-3xl dark:from-violet-950/30 dark:via-fuchsia-950/20" />

      {/* Badge */}
      <div className="relative mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500" />
        AI-powered voice generation
      </div>

      {/* Headline */}
      <h1 className="relative max-w-3xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl leading-[1.08]">
        Every voice,{" "}
        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
          perfectly crafted
        </span>
      </h1>

      {/* Subheadline */}
      <p className="relative mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
        Turn any text into lifelike speech in seconds. Clone voices, choose from
        20+ studio-quality voices, and generate audio at scale.
      </p>

      {/* CTAs */}
      <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link href={isSignedIn ? "/text-to-speech" : "/sign-in"}>
          <Button
            size="lg"
            className="gap-2 px-7 text-sm font-semibold shadow-md"
          >
            Start for free
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
        <a href="#how-it-works">
          <Button
            variant="outline"
            size="lg"
            className="gap-2 px-7 text-sm font-semibold"
          >
            <Play className="h-4 w-4" />
            See how it works
          </Button>
        </a>
      </div>

      {/* Demo waveform card */}
      <div className="relative mt-16 w-full max-w-lg rounded-2xl border border-border bg-card shadow-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground">
            <Volume2 className="h-4 w-4 text-background" />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-foreground">
              Aaron — Audiobook
            </p>
            <p className="text-xs text-muted-foreground">Soothing and calm</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="h-1 w-10 rounded-full bg-border" />
            <div className="h-2 w-3 rounded-full bg-foreground/30" />
            <div className="h-4 w-3 rounded-full bg-foreground/60" />
            <div className="h-6 w-3 rounded-full bg-foreground" />
            <div className="h-4 w-3 rounded-full bg-foreground/60" />
            <div className="h-2 w-3 rounded-full bg-foreground/30" />
            <div className="h-3 w-3 rounded-full bg-foreground/50" />
            <div className="h-5 w-3 rounded-full bg-foreground/80" />
            <div className="h-2 w-3 rounded-full bg-foreground/30" />
            <div className="h-1 w-10 rounded-full bg-border" />
          </div>
        </div>
        <p className="text-sm text-muted-foreground italic leading-relaxed">
          `Welcome to the future of voice AI. Every word, every emotion —
          rendered with perfect clarity and warmth.`
        </p>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
const features = [
  {
    icon: Mic2,
    title: "Voice Cloning",
    description:
      "Upload a short audio sample and clone any voice with stunning accuracy. Perfect for custom brand voices.",
  },
  {
    icon: Wand2,
    title: "Text-to-Speech",
    description:
      "Convert any text into natural-sounding speech. Fine-tune emotion, pace, and tone with expressive controls.",
  },
  {
    icon: Globe2,
    title: "20+ Studio Voices",
    description:
      "Choose from a curated library of professional voices across accents, languages, and speaking styles.",
  },
];

function Features() {
  return (
    <section id="features" className="px-6 py-16 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Features
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-foreground">
            Everything you need for
            <br />
            world-class audio
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group rounded-2xl border border-border bg-background p-8 transition-shadow hover:shadow-lg"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-foreground">
                  <Icon className="h-5 w-5 text-background" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────
const steps = [
  {
    number: "01",
    icon: Layers,
    title: "Choose your voice",
    description:
      "Pick from 20+ studio-quality system voices, or upload your own audio sample to clone a voice.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Write your script",
    description:
      "Type or paste any text — product descriptions, narrations, dialogue, or anything else you need.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Generate & download",
    description:
      "Hit generate and get broadcast-quality WAV audio in seconds, ready to use anywhere.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            How it works
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-foreground">
            Go from text to audio
            <br />
            in three steps
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-border bg-background p-8"
              >
                <span className="mb-5 block text-5xl font-black text-border select-none">
                  {step.number}
                </span>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                  <Icon className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────
function CTA({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-10 py-16 text-center">
          {/* Decorative blobs */}
          <div className="pointer-events-none absolute -top-16 -left-16 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" />

          <h2 className="relative text-4xl font-bold tracking-tight text-background sm:text-5xl">
            Your voice, everywhere.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-base text-background/60">
            Join thousands of creators using VoicyLabsAI to bring their words to
            life. Free to start — no credit card required.
          </p>
          <div className="relative mt-8 flex justify-center gap-3">
            <Link href={isSignedIn ? "/text-to-speech" : "/sign-in"}>
              <Button
                size="lg"
                variant="secondary"
                className="gap-2 px-8 text-sm font-semibold"
              >
                Get started for free
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="VoicyLabsAI logo"
            width={28}
            height={28}
          />
          <span className="text-sm font-semibold text-foreground">
            VoicyLabsAI
          </span>
        </Link>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} VoicyLabsAI. All rights reserved.
        </p>
        <div className="flex gap-5">
          <Link
            href="/sign-in"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/sign-in"
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Sign up
          </Link>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const { isSignedIn } = useAuth();
  return (
    <div className="min-h-screen font-sans bg-background text-foreground">
      <Navbar isSignedIn={!!isSignedIn} />
      <Hero isSignedIn={!!isSignedIn} />
      <Features />
      <HowItWorks />
      <CTA isSignedIn={!!isSignedIn} />
      <Footer />
    </div>
  );
}
