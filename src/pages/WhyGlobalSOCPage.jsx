import { useEffect, useRef } from 'react';
import {
  Shield, Cpu, Users, Globe, Zap, Database, ShieldCheck
} from 'lucide-react';

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}

const combineItems = [
  { icon: Shield, text: 'Live human expertise' },
  { icon: Cpu, text: 'AI-driven automation' },
  { icon: Users, text: 'Real-world operational experience' },
  { icon: Globe, text: 'Local presence with global capability' },
  { icon: Zap, text: 'And a forward-looking vision built for the future of cybersecurity' }
];

const ecosystemItems = [
  '24/7 Managed Security Operations Centre (SOC)',
  'AI-Powered Threat Detection & Response',
  'Offensive & Defensive Cybersecurity Services',
  'OT / Industrial Cybersecurity',
  'AI Governance, Risk & Compliance',
  'Digital Forensics & Incident Response',
  'Cyber Insurance Readiness Services',
  'Cybersecurity Academy & Workforce Development'
];

const differentCards = [
  {
    Icon: Shield,
    title: '24/7 Live Security Operations Centre',
    desc: 'Real analysts. Real monitoring. Real-time response.'
  },
  {
    Icon: Cpu,
    title: 'AI-Powered Security Operations',
    desc: 'Advanced AI automation helps reduce noise, accelerate detection, and improve response efficiency.'
  },
  {
    Icon: Database,
    title: 'Full-Spectrum Cybersecurity Services',
    desc: 'From assessments and governance to managed defence and digital forensics — all under one ecosystem.'
  },
  {
    Icon: Zap,
    title: 'Agentic AI Security Leadership',
    desc: 'Helping organisations securely adopt and govern AI systems and AI-driven workflows.'
  },
  {
    Icon: Globe,
    title: 'OT + IT Cybersecurity Expertise',
    desc: 'Protecting both enterprise IT systems and operational technology environments.'
  },
  {
    Icon: ShieldCheck,
    title: 'Cyber Insurance Readiness',
    desc: 'Helping organisations improve insurability, reduce cyber risk exposure, and strengthen resilience.'
  },
  {
    Icon: Globe,
    title: 'Global Reach. Local Presence.',
    desc: 'A scalable model combining global expertise with local delivery and trusted relationships.'
  },
  {
    Icon: Users,
    title: 'Practitioner-Led Ecosystem',
    desc: 'Built by professionals with real-world cybersecurity, operations, governance, and incident response experience.'
  }
];

export default function WhyGlobalSOCPage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="page-hero" style={{ padding: '140px 0 100px', minHeight: 'unset' }}>
        <div className="container-xl">
          <div className="row align-items-center">
            <div className="col-12 col-lg-9">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 30 }}>
                <div style={{ width: 40, height: 1, background: 'var(--orange)' }}></div>
                <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '2px', color: 'var(--orange)', textTransform: 'uppercase' }}>
                  WHO WE ARE
                </span>
              </div>
              
              <h1 style={{ fontSize: 'clamp(40px, 6vw, 84px)', fontWeight: 900, lineHeight: 1.05, marginBottom: 30, background: 'linear-gradient(135deg, rgb(255, 102, 0) 0%, rgb(255, 133, 51) 50%, rgb(255, 255, 255) 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'rgba(0, 0, 0, 0)', letterSpacing: '-1px' }}>
                Enterprise-Grade Cybersecurity.<br />
                Built for the AI Era.
              </h1>
              
              <p style={{ fontSize: 18, color: '#fff', lineHeight: 1.7, maxWidth: 700 }}>
                Global SOC is a next-generation cybersecurity company helping organisations stay protected in an era of AI-powered threats, ransomware, digital fraud, operational disruption, and evolving cyber risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR FOUNDATION ── */}
      <section style={{ padding: '100px 0' }}>
        <div className="container-xl">
          <div className="row g-5">
            <div className="col-12 col-lg-6">
              <RevealSection>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
                  <div style={{ width: 40, height: 1, background: 'var(--orange)' }}></div>
                  <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '2px', color: 'var(--orange)', textTransform: 'uppercase' }}>
                    OUR FOUNDATION
                  </span>
                </div>
                
                <h2 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 900, background: 'linear-gradient(135deg, rgb(255, 102, 0) 0%, rgb(255, 133, 51) 50%, rgb(255, 255, 255) 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'rgba(0, 0, 0, 0)', marginBottom: 40, lineHeight: 1.05, letterSpacing: '-1px' }}>
                  We were founded on a simple belief:
                </h2>
                
                <p style={{ fontSize: 20, color: '#fff', lineHeight: 1.6, marginBottom: 30 }}>
                  Most small and mid-sized businesses face the same cyber threats as large enterprises — but without the same security budgets, specialist teams, or enterprise-level capabilities.
                </p>
                
                <p style={{ fontSize: 20, color: '#fff', lineHeight: 1.6, marginBottom: 40 }}>
                  That gap is exactly what we solve.
                </p>
                
                <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 30 }}>
                  Global SOC delivers enterprise-grade cybersecurity services, AI-powered security operations, and 24/7 threat monitoring designed specifically for modern businesses that need real protection without enterprise complexity or enterprise pricing.
                </p>
                
                <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  From proactive threat detection and incident response to OT security, AI security, cyber forensics, governance, compliance, and cyber insurance readiness — we provide end-to-end cybersecurity under one unified ecosystem.
                </p>
              </RevealSection>
            </div>

            {/* Right side boxes */}
            <div className="col-12 col-lg-6">
              <RevealSection delay={100}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  
                  {/* Box 1 */}
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: '24px 32px' }}>
                    <h4 style={{ fontSize: 20, fontWeight: 700, color: '#fff', margin: 0 }}>
                      What makes us different is not just the technology we use.
                    </h4>
                  </div>

                  {/* Box 2 */}
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 40 }}>
                    <h4 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 24 }}>
                      It is the way we combine:
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                      {combineItems.map((item, idx) => (
                        <div key={idx} className="d-flex align-items-center gap-3">
                          <item.icon size={22} style={{ color: 'var(--orange)', flexShrink: 0 }} strokeWidth={1.5} />
                          <p style={{ fontSize: 16, color: '#fff', margin: 0 }}>{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Box 3 */}
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 40 }}>
                    <p style={{ fontSize: 16, color: '#fff', lineHeight: 1.7, marginBottom: 24 }}>
                      We are among the early cybersecurity companies focusing on Agentic AI Security — helping organisations securely adopt, govern, and protect AI systems before they become tomorrow's biggest attack surface.
                    </p>
                    <p style={{ fontSize: 16, color: '#fff', marginBottom: 20 }}>Our ecosystem includes:</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 30 }}>
                      {ecosystemItems.map((item, idx) => (
                        <div key={idx} className="d-flex align-items-start gap-3">
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--orange)', marginTop: 9, flexShrink: 0 }} />
                          <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
                      As a Microsoft for Startups and Microsoft ISV partner, Global SOC combines global technology standards with practical, business-focused cybersecurity delivery.
                    </p>
                    <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                      But Global SOC is more than a cybersecurity provider. We are building a global cybersecurity ecosystem — where businesses gain enterprise-grade protection, professionals build future-ready careers, and local communities gain access to world-class cyber defence capabilities.
                    </p>
                  </div>

                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY GLOBAL SOC EXISTS ── */}
      <section style={{ padding: '100px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div style={{ maxWidth: 1000 }}>
              <h2 style={{ fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 900, background: 'linear-gradient(135deg, rgb(255, 102, 0) 0%, rgb(255, 133, 51) 50%, rgb(255, 255, 255) 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'rgba(0, 0, 0, 0)', marginBottom: 60, lineHeight: 1, letterSpacing: '-2px' }}>
                WHY GLOBAL SOC EXISTS
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <p style={{ fontSize: 22, color: '#fff', lineHeight: 1.6, margin: 0 }}>
                  Because cyber threats are no longer targeting only large enterprises.
                </p>
                <p style={{ fontSize: 20, color: '#fff', lineHeight: 1.6, margin: 0 }}>
                  Today, ransomware, AI-driven attacks, identity theft, operational disruption, and digital fraud affect businesses of every size. Yet most organisations still lack access to affordable, enterprise-grade cybersecurity capabilities.
                </p>
                <p style={{ fontSize: 20, color: '#fff', lineHeight: 1.6, margin: 0 }}>
                  Global SOC was created to change that.
                </p>
                <p style={{ fontSize: 20, color: '#fff', lineHeight: 1.6, margin: 0 }}>
                  We believe cybersecurity should not be a luxury available only to large corporations.
                </p>
                <p style={{ fontSize: 20, color: '#fff', lineHeight: 1.6, margin: 0 }}>
                  Our mission is to make intelligent, scalable, and enterprise-grade cybersecurity accessible to organisations of every size — while preparing businesses for the future of AI-driven security challenges.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── WHAT MAKES US DIFFERENT ── */}
      <section style={{ padding: '100px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <h2 style={{ fontSize: 'clamp(48px, 7vw, 96px)', fontWeight: 900, background: 'linear-gradient(135deg, rgb(255, 102, 0) 0%, rgb(255, 133, 51) 50%, rgb(255, 255, 255) 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'rgba(0, 0, 0, 0)', marginBottom: 80, lineHeight: 1, letterSpacing: '-2px' }}>
              WHAT MAKES US DIFFERENT
            </h2>
          </RevealSection>

          <div className="row" style={{ rowGap: 60, columnGap: 20 }}>
            {differentCards.map((item, idx) => (
              <div className="col-12 col-md-6" key={idx}>
                <RevealSection delay={(idx % 2) * 100}>
                  <div className="d-flex gap-4">
                    <item.Icon size={28} style={{ color: 'var(--orange)', flexShrink: 0, marginTop: 4 }} strokeWidth={1.5} />
                    <div>
                      <h4 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 16, lineHeight: 1.3 }}>
                        {item.title}
                      </h4>
                      <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section style={{ padding: '80px 0 120px' }}>
        <div className="container-xl">
          <div className="row g-5">
            <div className="col-12 col-lg-6">
              <RevealSection>
                <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 32, padding: '56px 48px', height: '100%', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'linear-gradient(90deg, transparent, rgba(255,102,0,0.4), transparent)' }}></div>
                  <h5 style={{ fontSize: 14, fontWeight: 800, letterSpacing: '3px', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: 32 }}>
                    OUR MISSION
                  </h5>
                  <h3 style={{ fontSize: 'clamp(32px, 3.5vw, 40px)', fontWeight: 900, background: 'linear-gradient(135deg, rgb(255, 102, 0) 0%, rgb(255, 133, 51) 50%, rgb(255, 255, 255) 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'rgba(0, 0, 0, 0)', marginBottom: 32, lineHeight: 1.2 }}>
                    To make enterprise-grade cybersecurity accessible, intelligent, and practical for organisations of every size.
                  </h3>
                  <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                    We believe the next generation of resilient businesses is built on security that is not only powerful, but also easy to adopt, manage, and scale.
                  </p>
                </div>
              </RevealSection>
            </div>

            <div className="col-12 col-lg-6">
              <RevealSection delay={100}>
                <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 32, padding: '56px 48px', height: '100%', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'linear-gradient(90deg, transparent, rgba(255,102,0,0.4), transparent)' }}></div>
                  <h5 style={{ fontSize: 14, fontWeight: 800, letterSpacing: '3px', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: 32 }}>
                    OUR VISION
                  </h5>
                  <h3 style={{ fontSize: 'clamp(32px, 3.5vw, 40px)', fontWeight: 900, background: 'linear-gradient(135deg, rgb(255, 102, 0) 0%, rgb(255, 133, 51) 50%, rgb(255, 255, 255) 100%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'rgba(0, 0, 0, 0)', marginBottom: 32, lineHeight: 1.2 }}>
                    To build a globally connected cybersecurity ecosystem that empowers businesses, develops future-ready cyber talent, and secures the next generation of AI-driven enterprise
                  </h3>
                  <p style={{ fontSize: 18, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
                    Global SOC is more than a cybersecurity provider. We are building a global ecosystem where businesses gain enterprise-grade protection, professionals build future-ready careers, and local communities gain access to world-class cyber defence capabilities.
                  </p>
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
