import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, CheckCircle, Flag, FileText, Globe, ShieldAlert, Target } from 'lucide-react';

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return <div ref={ref}>{children}</div>;
}

const journeySteps = [
  {
    title: 'Assess',
    desc: 'Inventory all AI systems. Score each by risk tier. Identify critical gaps.',
  },
  {
    title: 'Design',
    desc: 'Build a governance framework tailored to your industry and regulatory context.',
  },
  {
    title: 'Deploy',
    desc: 'Embed controls, tooling, and automated policy enforcement into your AI pipelines.',
  },
  {
    title: 'Monitor',
    desc: 'Continuous oversight with alerts, dashboards, and quarterly risk reviews.',
  },
];

const capabilities = [
  {
    title: 'AI Risk Identification',
    desc: 'Automated scanning of AI systems to surface hidden risks — from model bias to data poisoning vulnerabilities across your entire AI portfolio.',
  },
  {
    title: 'Policy Automation',
    desc: 'Turn regulatory requirements into enforceable machine-readable policies. Automate compliance checks with every model update or deployment.',
  },
  {
    title: 'Continuous Monitoring',
    desc: 'Real-time dashboards tracking model drift, fairness metrics, performance degradation, and data quality across production AI systems.',
  },
  {
    title: 'Regulatory Mapping',
    desc: 'Align your AI governance posture to NIST AI RMF, EU AI Act, ISO/IEC 42001, GDPR, and sector-specific frameworks simultaneously.',
  },
  {
    title: 'Incident Response Integration',
    desc: 'Bi-directional link with your SOC and DFIR teams to escalate AI-specific incidents with pre-built playbooks and chain-of-custody protocols.',
  },
  {
    title: 'Board-Level Reporting',
    desc: 'Auto-generated executive risk reports in plain language — providing board-level visibility into your AI risk posture without technical jargon.',
  },
];

export default function AIGPPage() {
  return (
    <div>
      <section className="page-hero" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: 'auto', background: 'radial-gradient(circle at 15% 10%, rgba(255,102,51,0.12), transparent 20%), radial-gradient(circle at 80% 20%, rgba(255,102,51,0.08), transparent 30%), linear-gradient(180deg, #080b10 0%, #0b1018 100%)' }}>
        <div className="container-xl">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3">
            <Link to="/" className="inline-flex items-center justify-center border border-white/20 hover:border-[#ff6a33]/60 text-white font-bold px-6 py-2.5 rounded text-sm transition-all hover:shadow-[0_0_15px_rgba(255,106,51,0.4)]">
              Back to Modules
            </Link>
            <div className="section-label mb-0">MELBOURNE AI CRISIS — MARCH 2026</div>
          </div>
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-7">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] mb-8 max-w-5xl" style={{ color: '#fff' }}>
                AI Is Rewriting<br />
                <span className="text-[#ff6a33]">Every Career.</span><br />
                Will You Adapt -<br />
                or Get Left Behind?
              </h1>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
                15,000+ Melbourne white-collar jobs eliminated in 18 months. AI-driven cyber incidents hitting hospitals, banks & infrastructure weekly. The professionals who govern AI are the ones who can't be replaced by it.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#register" className="inline-flex items-center justify-center bg-[#ff6a33] hover:bg-orange-500 text-white font-bold px-8 py-4 rounded-lg text-base transition-all hover:shadow-[0_0_30px_rgba(255,106,51,0.5)] hover:-translate-y-0.5">
                  Reserve Your Seat — AUD $3,950
                </a>
                <a href="#post-incident-demand" className="inline-flex items-center justify-center border border-white/20 hover:border-[#ff6a33]/60 hover:bg-[#ff6a33]/5 text-white font-bold px-8 py-4 rounded-lg text-base transition-all hover:-translate-y-0.5">
                  Post-Incident Demand ↓
                </a>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div style={{ background: 'rgba(8, 11, 18, 0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 28, padding: 24 }}>
                <div className="row row-cols-2 g-4">
                  {[
                    { value: '15,000+', label: 'Melbourne jobs cut by AI' },
                    { value: 'AUD $3,950', label: 'All-inclusive program fee' },
                    { value: '+56%', label: 'Salary premium, AI governance' },
                    { value: '340K', label: 'New AI governance roles needed globally by 2030' },
                  ].map(item => (
                    <div key={item.label} className="col">
                      <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 24, padding: 22, minHeight: 140 }}>
                        <p style={{ fontSize: '2rem', fontWeight: 900, marginBottom: 10, color: '#ff6a33', lineHeight: 1 }}>{item.value}</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6, textTransform: 'uppercase' }}>{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg-card)', padding: '88px 0' }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <div className="section-label mb-3">Program Journey</div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 900, color: '#fff', marginBottom: 16 }}>
              A practical four-step governance path
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 620, margin: '0 auto', lineHeight: 1.8 }}>
              The AI Risk & Governance Program is designed to move organisations from discovery to operational control with a strong compliance foundation.
            </p>
          </div>
          <div className="row g-4">
            {journeySteps.map((step, index) => (
              <div key={step.title} className="col-12 col-md-6 col-xl-3">
                <RevealSection delay={index * 80}>
                  <div className="gs-card" style={{ padding: 28, minHeight: 220 }}>
                    <div className="badge-pill mb-3">0{index + 1}</div>
                    <h3 style={{ fontSize: 20, fontWeight: 900, marginBottom: 12, color: '#fff' }}>{step.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{step.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg-primary)', padding: '88px 0' }}>
        <div className="container-xl">
          <div className="text-center mb-5">
            <div className="section-label mb-3">Program Capabilities</div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 900, color: '#fff', marginBottom: 16 }}>
              What this module delivers
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 620, margin: '0 auto', lineHeight: 1.8 }}>
              Built for enterprise AI programs that require both technical controls and executive accountability.
            </p>
          </div>
          <div className="row g-4">
            {capabilities.map((cap, index) => (
              <div key={cap.title} className="col-12 col-md-6 col-xl-4">
                <RevealSection delay={index * 80}>
                  <div className="gs-card" style={{ padding: 28, minHeight: 220 }}>
                    <div className="icon-wrap icon-lg mx-auto mb-4" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--orange)' }}><BookOpen size={22} /></div>
                    <h3 style={{ fontSize: 18, fontWeight: 900, marginBottom: 12, color: '#fff' }}>{cap.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{cap.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" style={{ padding: '88px 0' }} id="register">
        <div className="container-xl">
          <div className="text-center">
            <div className="section-label mb-4">Enrollment</div>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
              Contact our team to reserve your seat
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 620, margin: '0 auto 36px', lineHeight: 1.8 }}>
              Post-incident demand is high and seats are limited. Submit your interest now to receive cohort details and the full program brief.
            </p>
            <a href="https://wa.me/14049899733" target="_blank" rel="noreferrer" className="btn-orange" style={{ padding: '16px 40px' }}>
              Chat on WhatsApp <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
