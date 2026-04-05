import { Navbar } from '@/components/navbar';
import { Mail, ArrowRight, Workflow, Megaphone, Settings, Handshake, Search, Layers, Rocket, Repeat } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">

      {/* ============================================
          ATMOSPHERIC BACKGROUND SYSTEM
          ============================================ */}

      {/* Mesh gradient field */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 70% 20%, rgba(110, 231, 160, 0.04) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 20% 80%, rgba(74, 124, 94, 0.04) 0%, transparent 55%),
            radial-gradient(ellipse 90% 70% at 50% 50%, rgba(74, 124, 94, 0.02) 0%, transparent 70%)
          `,
        }}
      />

      {/* Ambient orbs */}
      <div
        className="pointer-events-none fixed z-0"
        aria-hidden="true"
        style={{
          top: '5%',
          right: '-8%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(110, 231, 160, 0.1) 0%, rgba(74, 124, 94, 0.03) 40%, transparent 70%)',
          filter: 'blur(80px)',
          animation: 'orb-float-1 22s ease-in-out infinite',
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        aria-hidden="true"
        style={{
          top: '55%',
          left: '-12%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(74, 124, 94, 0.08) 0%, rgba(74, 124, 94, 0.02) 45%, transparent 70%)',
          filter: 'blur(70px)',
          animation: 'orb-float-2 25s ease-in-out infinite',
        }}
      />
      <div
        className="pointer-events-none fixed z-0"
        aria-hidden="true"
        style={{
          bottom: '10%',
          right: '15%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(110, 231, 160, 0.04) 0%, transparent 60%)',
          filter: 'blur(60px)',
          animation: 'orb-float-3 20s ease-in-out infinite',
        }}
      />

      {/* Noise texture */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Vignette */}
      <div
        className="pointer-events-none fixed inset-0 z-[2]"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(10, 15, 13, 0.6) 100%)',
        }}
      />

      {/* ============================================
          NAVBAR
          ============================================ */}
      <Navbar />

      {/* ============================================
          SECTION 1: HERO
          ============================================ */}
      <section className="relative z-10 flex min-h-screen flex-col justify-center px-6">
        {/* Hero flare */}
        <div
          className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
          style={{
            width: '700px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(110, 231, 160, 0.06) 0%, rgba(74, 124, 94, 0.02) 50%, transparent 80%)',
            filter: 'blur(60px)',
            animation: 'hero-flare-pulse 18s ease-in-out infinite',
          }}
        />

        <div className="relative mx-auto w-full max-w-4xl pt-36 pb-24">
          <h1 className="text-[clamp(2.8rem,6.5vw,5rem)] font-extralight leading-[1.08] tracking-[0.015em] text-[#e8f0eb]">
            Build systems that
            <br />
            <span className="animated-gradient-text font-light">run your business</span>
            <br />
            for you.
          </h1>

          <p className="mt-8 max-w-md text-base leading-relaxed text-[#6b7c72]">
            AI-powered automation that eliminates manual work
            and scales without headcount.
          </p>

          <div className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSca0girJXnzC7gTC74-stg_z8pNXljWD6Dt_Li-6BYTOox1Gw/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-premium group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm tracking-[0.04em]"
            >
              <span className="relative z-10">Build My System</span>
              <ArrowRight size={15} className="relative z-10 opacity-50 transition-all duration-500 group-hover:opacity-90 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-20 flex items-center gap-6 text-[13px] text-[#6b7c72]">
            <a href="mailto:Yasas@hypergrowai.cc" className="flex items-center gap-2 transition-colors duration-300 hover:text-[#6ee7a0]">
              <Mail size={13} strokeWidth={1.5} className="opacity-50" />
              Yasas@hypergrowai.cc
            </a>
            <span className="h-3 w-px bg-[#1f2d26]" />
            <a href="https://x.com/YJstacked" target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-[#6ee7a0]">
              @YJstacked
            </a>
          </div>
        </div>

        {/* Abstract hero visual */}
        <div
          className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 hidden lg:block"
          aria-hidden="true"
        >
          <div className="relative">
            <div
              className="rounded-full border border-[#1f2d26]/60"
              style={{
                width: '280px',
                height: '280px',
                background: 'radial-gradient(circle at 30% 30%, rgba(110, 231, 160, 0.04) 0%, transparent 70%)',
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2a3d32]/40"
              style={{
                width: '180px',
                height: '180px',
                background: 'radial-gradient(circle at 40% 40%, rgba(110, 231, 160, 0.05) 0%, transparent 70%)',
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: '6px',
                height: '6px',
                background: 'var(--hg-accent-vivid)',
                boxShadow: '0 0 24px rgba(110, 231, 160, 0.3), 0 0 60px rgba(110, 231, 160, 0.1)',
              }}
            />
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ============================================
          SECTION 2: TENSION -> SOLUTION
          ============================================ */}
      <section className="relative z-10 px-6 py-32 md:py-40">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-20 md:grid-cols-[1fr,1.2fr] md:gap-16">
            {/* Tension */}
            <div className="space-y-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6b7c72]">
                The problem
              </p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-extralight leading-[1.12] text-[#e8f0eb]">
                You&apos;re scaling work.
                <br />
                <span className="text-[#6b7c72]">Not output.</span>
              </h2>
              <p className="text-[15px] leading-relaxed text-[#6b7c72]">
                More people. More cost. More errors.
                <br />
                Systems stay fragile. That breaks at scale.
              </p>
            </div>

            {/* Solution */}
            <div className="space-y-5 md:pt-20">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6ee7a0]/60">
                The shift
              </p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-extralight leading-[1.12] text-[#e8f0eb]">
                Replace effort
                <br />
                <span className="animated-gradient-text">with systems.</span>
              </h2>
              <p className="text-[15px] leading-relaxed text-[#6b7c72]">
                Infrastructure that executes end-to-end.
                <br />
                Marketing runs. Workflows trigger. Decisions accelerate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ============================================
          SECTION 3: CAPABILITIES — Clean 2x2 grid
          ============================================ */}
      <section className="relative z-10 px-6 py-32 md:py-40">
        <div className="section-shell mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6ee7a0]/50">
            What we build
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 md:gap-6">
            {[
              {
                icon: Workflow,
                title: 'AI Automation Systems',
                description: 'End-to-end workflows that eliminate repetitive work and execute tasks autonomously.',
              },
              {
                icon: Megaphone,
                title: 'Self-Running Marketing',
                description: 'Outbound, inbound, and nurturing systems that operate continuously without manual input.',
              },
              {
                icon: Settings,
                title: 'Custom Automations',
                description: 'Tailored backend systems designed around your exact business processes and bottlenecks.',
              },
              {
                icon: Handshake,
                title: 'Scaling Partnerships',
                description: 'Direct collaboration to rebuild operations for scale using custom AI infrastructure.',
              },
            ].map((item) => (
              <div key={item.title} className="glass-panel flex h-full min-h-[240px] flex-col px-7 py-8 md:px-9 md:py-9">
                <div className="icon-container mb-6">
                  <item.icon size={22} strokeWidth={1.6} />
                </div>
                <div className="flex flex-1 flex-col">
                  <h3 className="text-[1.2rem] font-light tracking-[0.02em] leading-[1.2] text-[#e8f0eb]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#6b7c72]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ============================================
          SECTION 4: OUTCOMES + FOMO — in a section shell
          ============================================ */}
      <section className="relative z-10 px-6 py-32 md:py-40">
        <div className="section-shell mx-auto max-w-4xl px-6 py-14 md:px-10 md:py-16">
          <div className="grid gap-20 md:grid-cols-[1.1fr,1fr] md:gap-12">
            {/* Outcomes */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6b7c72]">
                What this unlocks
              </p>
              <div className="mt-8 flex flex-col gap-5 border-l border-[#2a3d32] pl-8">
                {[
                  'Reduce operational costs',
                  'Remove bottlenecks entirely',
                  'Scale without hiring',
                ].map((outcome, i) => (
                  <p key={i} className="text-[17px] font-light tracking-wide text-[#c8d4cc]">
                    {outcome}
                  </p>
                ))}
              </div>
            </div>

            {/* FOMO */}
            <div className="md:pt-10">
              <h2 className="text-[clamp(1.8rem,3.5vw,2.5rem)] font-extralight leading-[1.12] text-[#e8f0eb]">
                The gap is widening.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#6b7c72]">
                Companies adopting AI systems move faster, operate leaner.
              </p>
              <p className="mt-2 text-[15px] font-light text-[#6ee7a0]/70">
                This is no longer optional.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ============================================
          SECTION 5: PROCESS — in a section shell
          ============================================ */}
      <section className="relative z-10 px-6 py-32 md:py-40">
        <div className="section-shell mx-auto max-w-5xl px-6 py-14 md:px-10 md:py-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6b7c72]">
            How it works
          </p>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {[
              { num: '01', text: 'Audit workflows', icon: Search },
              { num: '02', text: 'Design system', icon: Layers },
              { num: '03', text: 'Build & deploy', icon: Rocket },
              { num: '04', text: 'Operations run', icon: Repeat },
            ].map((step) => (
              <div key={step.num} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl font-extralight text-[#6ee7a0]/60">{step.num}</span>
                  <step.icon size={16} strokeWidth={1.5} className="text-[#2a3d32]" />
                </div>
                <span className="text-[15px] font-light tracking-wide text-[#c8d4cc]">
                  {step.text}
                </span>
                {/* Step connector line */}
                <div className="hidden md:block h-px w-full bg-gradient-to-r from-[#1f2d26]/60 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ============================================
          SECTION 6: FINAL CTA — in a section shell
          ============================================ */}
      <section className="relative z-10 px-6 py-32 md:py-44">
        {/* Localized glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
          style={{
            width: '500px',
            height: '300px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(110, 231, 160, 0.05) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        <div className="section-shell relative mx-auto max-w-3xl px-6 py-16 md:px-12 md:py-20 text-center">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extralight leading-[1.08] text-[#e8f0eb]">
            Stop doing work that
            <br />
            <span className="animated-gradient-text font-light">shouldn&apos;t exist.</span>
          </h2>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSca0girJXnzC7gTC74-stg_z8pNXljWD6Dt_Li-6BYTOox1Gw/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-premium group mx-auto mt-14 inline-flex items-center gap-3 rounded-full px-10 py-5 text-[15px] tracking-[0.04em]"
          >
            <span className="relative z-10">Build My System</span>
            <ArrowRight size={16} className="relative z-10 opacity-50 transition-all duration-500 group-hover:opacity-90 group-hover:translate-x-0.5" />
          </a>

          <div className="mt-14 flex flex-col items-center gap-3 text-[13px] text-[#6b7c72]">
            <a href="mailto:Yasas@hypergrowai.cc" className="transition-colors duration-300 hover:text-[#6ee7a0]">
              Yasas@hypergrowai.cc
            </a>
            <a href="https://x.com/YJstacked" target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-[#6ee7a0]">
              @YJstacked
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#1f2d26]/50 px-6 py-8">
        <p className="text-center text-[12px] tracking-wide text-[#6b7c72]/60">
          2026 HypergrowAI
        </p>
      </footer>
    </main>
  );
}
