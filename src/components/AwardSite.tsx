import { useState, useEffect, useRef } from 'react';
import customerWorkshop from './CustomerWorkshop.jpg';
import mentorshipProgramme from './MentorshipProgramme.jpg';
import nhsHrPresentation from './NHSHRPresentation.jpeg';
import techEdSupport from './TechEdSupport.jpg';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function FadeIn({ children, delay = 0, className = '' }: FadeInProps) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

interface QuoteCardProps {
  text: string;
  author: string;
  role: string;
}

function QuoteCard({ text, author, role }: QuoteCardProps) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(36px)',
        transition: 'opacity 0.75s ease, transform 0.75s ease',
      }}
    >
      <div
        className="relative rounded-2xl p-6 flex flex-col gap-4 h-full"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div className="text-5xl leading-none font-serif" style={{ color: 'rgba(251,191,36,0.4)' }}>"</div>
        <p className="text-sm leading-relaxed flex-1" style={{ color: '#CBD5E1' }}>{text}</p>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}>
          <p className="text-white font-semibold text-sm">{author}</p>
          <p className="text-xs mt-1" style={{ color: '#FBBF24' }}>{role}</p>
        </div>
      </div>
    </div>
  );
}

interface PhotoSlotProps {
  label: string;
  caption: string;
  src: string;
  alt: string;
}

function PhotoSlot({ label, caption, src, alt }: PhotoSlotProps) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'scale(1)' : 'scale(0.95)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      <div
        className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
        style={{
          aspectRatio: '4/3',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(251,191,36,0.45)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
        }}
      >
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{
            backgroundImage: `url(${src})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
          role="img"
          aria-label={alt}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 35%, rgba(8,6,19,0.9))' }} />
        <div className="absolute left-0 right-0 bottom-0 p-4">
          <p className="font-semibold text-sm text-white">{label}</p>
          <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>{caption}</p>
        </div>
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { id: 'why-win', label: 'Why Katie?' },
  { id: 'excellence', label: 'Excellence' },
  { id: 'growth', label: 'Growth' },
  { id: 'inclusion', label: 'Women in Tech' },
  { id: 'photos', label: 'Photos' },
];

const SECTION_IDS = NAV_ITEMS.map(n => n.id);

export function AwardSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div style={{ background: '#080613', color: '#fff', minHeight: '100vh', fontFamily: 'system-ui,-apple-system,sans-serif' }}>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(8,6,19,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
        }}
      >
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm"
              style={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)', color: '#000' }}
            >K</div>
            <span className="font-semibold text-sm hidden sm:block" style={{ color: 'rgba(255,255,255,0.8)' }}>
              Katie · UiPath
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: active === item.id ? '#FBBF24' : 'transparent',
                  color: active === item.id ? '#000' : 'rgba(255,255,255,0.5)',
                }}
                onMouseEnter={e => {
                  if (active !== item.id) {
                    (e.currentTarget as HTMLElement).style.color = '#fff';
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)';
                  }
                }}
                onMouseLeave={e => {
                  if (active !== item.id) {
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)';
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 transition-colors"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div
            className="md:hidden px-6 py-4 flex flex-col gap-2"
            style={{ background: 'rgba(8,6,19,0.97)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-left px-4 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: active === item.id ? '#FBBF24' : 'rgba(255,255,255,0.05)',
                  color: active === item.id ? '#000' : 'rgba(255,255,255,0.7)',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden" style={{ minHeight: '100vh' }}>
        {/* Ambient orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute rounded-full blur-3xl" style={{ top: '20%', left: '15%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(124,58,237,0.25), transparent)' }} />
          <div className="absolute rounded-full blur-3xl" style={{ bottom: '20%', right: '15%', width: 350, height: 350, background: 'radial-gradient(circle, rgba(217,119,6,0.2), transparent)' }} />
          <div className="absolute rounded-full blur-3xl" style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 300, height: 300, background: 'radial-gradient(circle, rgba(236,72,153,0.12), transparent)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Award badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8"
            style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)' }}
          >
            <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#FBBF24' }} viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#FBBF24' }}>
              CRN Women &amp; Diversity in Channel Awards 2026
</span>
          </div>

          <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#A78BFA' }}>
            Technical Employee of the Year
          </p>

          <h1
            className="font-black leading-none mb-4"
            style={{
              fontSize: 'clamp(5rem, 16vw, 9rem)',
              background: 'linear-gradient(135deg, #fff 0%, #DDD6FE 45%, #FCD34D 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Katie
          </h1>

          <p className="text-lg mb-1" style={{ color: 'rgba(255,255,255,0.5)' }}>Senior Pre-Sales Engineer</p>
          <p className="text-lg font-semibold mb-14" style={{ color: '#A78BFA' }}>UiPath · UK Public Sector &amp; Healthcare</p>

          {/* Impact stats */}
          <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto mb-14">
            {[
              { val: '£3.25M', label: 'Biggest deal of the financial year' },
              { val: '24', label: 'opportunities currently in the FY27 pipeline that I am supporting' },
              { val: '7 AEs', label: 'Supported across NHS, policing, central and local gov' },
            ].map(({ val, label }) => (
              <div
                key={val}
                className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="text-2xl md:text-3xl font-black mb-1" style={{ color: '#FBBF24' }}>{val}</div>
                <div className="text-xs leading-tight" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => scrollTo('why-win')}
            className="flex flex-col items-center gap-2 mx-auto transition-all duration-200"
            style={{ color: 'rgba(255,255,255,0.35)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
          >
            <span className="text-xs uppercase tracking-widest">Explore</span>
            <svg className="w-5 h-5 award-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Q1 */}
      <section id="why-win" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-start gap-5 mb-10">
              <span className="text-7xl font-black leading-none select-none" style={{ color: 'rgba(255,255,255,0.04)' }}>01</span>
              <div>
                <div className="w-10 h-1 mb-3 rounded-full" style={{ background: '#FBBF24' }} />
                <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: '#F1F5F9' }}>
                  Why should you be considered to win this category?
                </h2>
              </div>
            </div>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={0.08}>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                As a <span style={{ color: '#fff', fontWeight: 600 }}>Senior Pre-Sales Engineer at UiPath</span>, I support seven Account Executives across UK public sector and private healthcare, helping police forces, NHS trusts, and local and central government organisations find real opportunities to use automation and AI to reduce costs and ultimately make citizen and patient experiences better.
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                This isn't just a job for me. I have a genuine passion for public sector and using my technical capabilities to make a real impact.
              </p>
            </FadeIn>

            {/* SpaMedica highlight */}
            <FadeIn delay={0.16}>
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.08), rgba(245,158,11,0.04))', border: '1px solid rgba(251,191,36,0.2)' }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'rgba(251,191,36,0.15)' }}>
                    <svg className="w-5 h-5" style={{ color: '#FBBF24' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#FBBF24' }}>
                      Biggest Deal of the Financial Year
                    </p>
                    <p className="font-bold text-xl mb-3 text-white">SpaMedica · £3,250,365</p>
                    <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                      I joined UiPath in late 2025 and within just a few months helped close the biggest deal of the financial year. A new logo win with SpaMedica, a private eye hospital supporting the NHS, worth £3,250,365. The AE had never had pre-sales support before. My previous experience as a Senior Automation Solution Architect implementing solutions inside NHS organisations meant I could immediately identify the highest-ROI opportunities and speak the client's language, which was instrumental in securing the deal.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Testimonials grid */}
            <div className="grid md:grid-cols-3 gap-4 pt-2">
              {[
                {
                  text: "Katie has a rare ability to be both highly personable and deeply technical. She invested significant time tailoring her approach to the customer's specific challenges and as a result we are now moving into deal mode.",
                  author: 'Matt Hogarth',
                  role: 'RVP Public Sector UKI, UiPath',
                },
                {
                  text: "There's a bit of a void in the UK currently for testing expertise and Katie is filling that void.",
                  author: 'Ryan Bartlett',
                  role: 'Account Executive, UiPath',
                },
                {
                  text: "Katie's independent review and input has been invaluable. I am very grateful for her time and expertise.",
                  author: 'Paul Wrench',
                  role: 'Head of Automation, TBS',
                },
              ].map((q, i) => (
                <QuoteCard key={i} {...q} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-8" style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

      {/* Q2 */}
      <section id="excellence" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-start gap-5 mb-10">
              <span className="text-7xl font-black leading-none select-none" style={{ color: 'rgba(255,255,255,0.04)' }}>02</span>
              <div>
                <div className="w-10 h-1 mb-3 rounded-full" style={{ background: '#A78BFA' }} />
                <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: '#F1F5F9' }}>
                  Give an example of how you've excelled as a technical professional. What was the business impact?
                </h2>
              </div>
            </div>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={0.08}>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                Something I hear consistently is that I can take complex technical concepts and translate them into language that actually resonates with non-technical audiences. In pre-sales, if you can't do that, technical knowledge alone won't move a deal forward.
              </p>
            </FadeIn>

            {/* Webinar series */}
            <FadeIn delay={0.12}>
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.05))', border: '1px solid rgba(139,92,246,0.2)' }}
              >
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#A78BFA' }}>
                  Monthly Webinar Series
                </p>
                <p className="font-bold text-lg mb-3 text-white">UiPath AI Capabilities for UK Public Sector</p>
                <p className="text-sm leading-relaxed mb-3" style={{ color: '#94A3B8' }}>
                  To put this into practice at scale, I launched a monthly webinar series for all UK public sector customers, covering UiPath AI capabilities with live demos. The feedback speaks for itself:
                </p>
                <div
                  className="rounded-xl p-4 mb-5"
                  style={{ background: 'rgba(255,255,255,0.04)', borderLeft: '3px solid #A78BFA' }}
                >
                  <p className="text-sm italic leading-relaxed" style={{ color: '#94A3B8' }}>
                    "It's such a good format with really helpful information that I can understand - keep up the amazing work."
                  </p>
                  <p className="text-xs mt-2 font-semibold" style={{ color: '#A78BFA' }}>— Tricia, RPA Developer, CCS NHS Trust</p>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                  As a result of this webinar series, customers now genuinely understand products like Agents, Conversational AI and Intelligent Document Processing. This means they can identify their own use cases, which directly accelerates pipeline.
                </p>
              </div>
            </FadeIn>

            {/* NHS PoC */}
            <FadeIn delay={0.16}>
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(20,184,166,0.04))', border: '1px solid rgba(16,185,129,0.2)' }}
              >
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#34D399' }}>
                  Reusable NHS Proof of Concept
                </p>
                <p className="font-bold text-lg mb-3 text-white">NHS E2E Recruitment Automation</p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#94A3B8' }}>
                  The piece I'm most proud of is a reusable end-to-end PoC I built for NHS HR recruitment, drawing on my years of experience actually working inside NHS organisations. Because I understand how these organisations operate from the inside, I was able to design something that solves a real problem in a way that is practical to implement and replicable across any trust in the country. The estimated saving per trust is around £290,000 per year after deployment, and we are already in active conversations with four customers about implementing it. At a time when the NHS is managing a 7 million person waiting list and facing enormous financial pressure, helping trusts reduce back office costs so they can reinvest in frontline care is exactly the kind of impact I came into this industry to make.
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { val: '£290K', label: 'Estimated saving per trust per year after deployment', color: '#34D399' },
                    { val: '4', label: 'Customers in active conversations about implementing it', color: '#34D399' },
                    { val: '7M', label: 'People on the NHS waiting list — the urgency', color: '#FBBF24' },
                  ].map(({ val, label, color }) => (
                    <div
                      key={val}
                      className="rounded-xl p-3 text-center"
                      style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                      <div className="text-2xl font-black mb-1" style={{ color }}>{val}</div>
                      <div className="text-xs leading-tight" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-8" style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

      {/* Q3 */}
      <section id="growth" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-start gap-5 mb-10">
              <span className="text-7xl font-black leading-none select-none" style={{ color: 'rgba(255,255,255,0.04)' }}>03</span>
              <div>
                <div className="w-10 h-1 mb-3 rounded-full" style={{ background: '#F87171' }} />
                <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: '#F1F5F9' }}>
                  Tell us candidly about a mistake you've made and what it's taught you.
                </h2>
              </div>
            </div>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={0.08}>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                I only moved into pre-sales when I joined UiPath in late 2025, and early on I found myself in situations where an AE was pushing a solution I had genuine technical doubts about. As the new person (and the only woman in a team of male AEs!) I struggled to find my voice and speak up.
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{ background: 'linear-gradient(135deg, rgba(248,113,113,0.08), rgba(244,63,94,0.04))', border: '1px solid rgba(248,113,113,0.2)' }}
              >
                <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#F87171' }}>The Lesson</p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#94A3B8' }}>
                  I said yes when I should have pushed back and a solution was promised to a customer with projected savings I didn't fully believe in. As that customer has moved into delivery, those concerns are becoming evident.
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                  It taught me something I now feel strongly about: the most valuable thing I bring isn't technical knowledge alone, it's an honest technical perspective, even when that is uncomfortable. I've since made it imperative that I name my doubts out loud during qualification, rather than letting them sit quietly.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.16}>
              <div
                className="rounded-2xl p-6"
                style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(109,40,217,0.04))', border: '1px solid rgba(124,58,237,0.2)' }}
              >
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#C4B5FD' }}>Personal Growth</p>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: '#94A3B8' }}>
                  There is also something more personal in it. As a woman in a male-dominated environment, imposter syndrome is real. I constantly question whether I actually know what I was talking about. But being proven right in this situation, as uncomfortable as it was, gave me something I needed, which is{' '}
                  <span className="text-white font-semibold">genuine confidence in my own judgement.</span>
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-8" style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

      {/* Q4 */}
      <section id="inclusion" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-start gap-5 mb-10">
              <span className="text-7xl font-black leading-none select-none" style={{ color: 'rgba(255,255,255,0.04)' }}>04</span>
              <div>
                <div className="w-10 h-1 mb-3 rounded-full" style={{ background: '#F472B6' }} />
                <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: '#F1F5F9' }}>
                  What is the one thing you would do to encourage more women into technical roles?
                </h2>
              </div>
            </div>
          </FadeIn>

          <div className="space-y-6">
            <FadeIn delay={0.08}>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                I'm currently the only female pre-sales engineer in my UK team, so this is something I actively think about and try to do something about.
                {' '}My strong belief is that <span className="text-white font-semibold">early engagement is everything.</span>{' '}
                I was lucky enough to study IT at school, which led me to a Computer Science degree and that early exposure shaped everything that followed. It is so much easier to build technical confidence when you're learning in an environment where it's a requirement, not a choice.
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div className="grid md:grid-cols-2 gap-4">
                <div
                  className="rounded-2xl p-6"
                  style={{ background: 'linear-gradient(135deg, rgba(244,114,182,0.08), rgba(236,72,153,0.04))', border: '1px solid rgba(244,114,182,0.2)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(244,114,182,0.15)' }}>
                    <svg className="w-5 h-5" style={{ color: '#F472B6' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#F472B6' }}>Women in IT Mentorship</p>
                  <p className="font-bold mb-2 text-white">Monash University Programme</p>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: '#F472B6' }}>Programme 1</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                    A Women in IT mentorship programme with Monash University, supporting female students to build confidence and plan for their careers.
                  </p>
                </div>

                <div
                  className="rounded-2xl p-6"
                  style={{ background: 'linear-gradient(135deg, rgba(167,139,250,0.08), rgba(139,92,246,0.04))', border: '1px solid rgba(167,139,250,0.2)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(167,139,250,0.15)' }}>
                    <svg className="w-5 h-5" style={{ color: '#A78BFA' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#A78BFA' }}>STEM Outreach</p>
                  <p className="font-bold mb-2 text-white">Digital Future Thinkers</p>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: '#A78BFA' }}>Programme 2</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#94A3B8' }}>
                    The Digital Future Thinkers programme, where I volunteered with Year 10 students from Liverpool Girls High School, giving them a real picture of what a STEM career looks like and helping them build the skills to thrive in a fast-changing world.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.16}>
              <div
                className="rounded-2xl p-6 md:p-8"
                style={{ background: 'linear-gradient(135deg, rgba(251,191,36,0.08), rgba(245,158,11,0.04))', border: '1px solid rgba(251,191,36,0.2)' }}
              >
                <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: '#FBBF24' }}>Why it matters</p>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                  I'll keep showing up to these types of programmes because representation matters. When a teenage girl sees a woman in a technical role who genuinely loves what she does and doesn't fit the stereotype of what an engineer or developer is supposed to look like, it opens a door in their mind that they might not have known was there.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-base md:text-lg leading-relaxed" style={{ color: '#94A3B8' }}>
                Social stereotypes around who belongs in tech are still very real and the best way to break them down is to simply be visible, be passionate, and show up.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <div className="mx-8" style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />

      {/* Photos */}
      <section id="photos" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="mb-10">
              <div className="w-10 h-1 mb-3 rounded-full" style={{ background: '#FBBF24' }} />
              <h2 className="text-xl md:text-2xl font-bold text-white">Photos</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-4">
            {[
              {
                label: 'Customer Workshop',
                caption: 'Supporting customers through hands-on automation workshops',
                src: customerWorkshop,
                alt: 'Katie at a customer workshop',
              },
              {
                label: 'NHS HR Presentation',
                caption: 'Presenting the NHS recruitment automation proof of concept',
                src: nhsHrPresentation,
                alt: 'Katie presenting NHS recruitment automation',
              },
              {
                label: 'Mentorship Programme',
                caption: 'Supporting women in technology through mentoring and outreach',
                src: mentorshipProgramme,
                alt: 'Online mentorship programme session',
              },
              {
                label: 'Tech Ed Support',
                caption: 'Working with public sector teams on technical enablement',
                src: techEdSupport,
                alt: 'Katie visiting Police Scotland for technical education support',
              },
            ].map((p) => (
              <PhotoSlot key={p.label} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-3">
            <svg className="w-5 h-5" style={{ color: '#FBBF24' }} viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="font-bold text-white">CRN Women &amp; Diversity in Channel Awards 2026</span>
          </div>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Technical Employee of the Year · Katie · Senior Pre-Sales Engineer, UiPath
          </p>
        </div>
      </footer>
    </div>
  );
}
