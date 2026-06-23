import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import {
  Shield, Lock, FlaskConical, Scale, ShieldCheck,
  Rocket, DollarSign, Zap, BookOpen,
  GraduationCap, Award, Briefcase, Headphones, Monitor,
  CheckCircle, XCircle, ArrowRight, ChevronRight,
  Activity, Key,
} from 'lucide-react';

const modulesData = [
  {
    moduleNumber: 'Module 01',
    path: '/modules/ai-risk-governance',
    Icon: Shield,
    title: 'AI Risk & Governance Program',
    subtitle: 'END-TO-END AI ACCOUNTABILITY',
    desc: 'Establish a comprehensive framework to identify, assess, and mitigate AI-driven risks across your enterprise. Our program embeds governance guardrails directly into the AI lifecycle — from model development through production — ensuring regulatory alignment, continuous audit trails, and board-level visibility.',
    bullets: [
      'Risk scoring & classification',
      'Policy automation',
      'Regulatory mapping (NIST, EU AI Act)',
      'Executive dashboards'
    ],
    downloadPath: '/assets/AIGP.docx'
  },
  {
    moduleNumber: 'Module 02',
    path: '/soc-dfir',
    Icon: Activity,
    title: 'SOC + DFIR',
    subtitle: 'DETECT. RESPOND. RECOVER.',
    desc: 'A unified Security Operations Center fused with Digital Forensics & Incident Response capabilities. We provide 24/7 threat monitoring, AI-augmented detection, and rapid containment strategies that reduce mean-time-to-respond (MTTR) from days to minutes — backed by experienced forensic analysts.',
    bullets: [
      '24/7 AI-powered SOC monitoring',
      'Forensic investigation',
      'Playbook-driven response',
      'Threat Intelligence Integration'
    ],
    downloadPath: '/assets/SOC+DFIR page.docx'
  },
  {
    moduleNumber: 'Module 03',
    path: '/iam',
    Icon: Key,
    title: 'AI Identity Access Management',
    subtitle: 'ZERO-TRUST IDENTITY FOR THE AI ERA',
    desc: "Traditional IAM wasn't built for AI agents, autonomous pipelines, and LLM-powered workflows. Our AI-native IAM solution enforces least-privilege access for both humans and machine identities — preventing unauthorized data access, privilege escalation, and shadow-AI risks.",
    bullets: [
      'Machine identity governance',
      'Zero-trust architecture',
      'Behavioral anomaly detection',
      'Autonomous agent access control'
    ],
    downloadPath: '/assets/IAM.docx'
  },
  {
    moduleNumber: 'Module 04',
    path: '/ai-security',
    Icon: Lock,
    title: 'AI Security Program',
    subtitle: 'SECURE AI FROM MODEL TO PRODUCTION',
    desc: 'A holistic AI security program that protects your entire AI supply chain — from training data integrity and model hardening to inference-time defenses and adversarial robustness. We align your security posture with the evolving landscape of AI-specific attack vectors.',
    bullets: [
      'Model poisoning prevention',
      'Adversarial input defense',
      'MLSecOps pipeline integration',
      'Continuous red-teaming'
    ],
    downloadPath: '#'
  },
  {
    moduleNumber: 'Module 05',
    path: '/caep',
    Icon: Award,
    title: 'Certified AI Evaluation Professional',
    subtitle: 'AI RISK ASSESSMENT & AUDIT MASTERY',
    desc: 'A specialist credential for AI evaluators, auditors and governance leaders. Learn to assess model risk, certify AI systems, and produce audit-ready reports that meet regulatory and corporate due-diligence standards.',
    bullets: [
      'AI risk assessment frameworks',
      'Model audit and certification',
      'Ethical impact review',
      'Regulatory compliance evidence'
    ],
    downloadPath: '/assets/CAEP.docx'
  }
];

const stats = [
  { Icon: GraduationCap, label: 'Expert Instructors', sub: 'Active SOC professionals', anim: 'hover-float' },
  { Icon: Award,         label: 'Industry Recognised', sub: 'Globally accepted certifications', anim: 'hover-spin' },
  { Icon: Briefcase,     label: 'Job-Ready Skills', sub: 'Employer-demanded expertise', anim: 'hover-bounce' },
  { Icon: Headphones,    label: 'Career Support', sub: 'End-to-end career guidance', anim: 'hover-float' },
  { Icon: Monitor,       label: 'Flexible Learning', sub: 'Live & online sessions', anim: 'hover-glow' },
];

const promises = [
  { Icon: Rocket,     title: 'Future-Ready Careers',     desc: 'Launch into in-demand AI & cybersecurity roles.', anim: 'anim-float' },
  { Icon: DollarSign, title: 'High Salary Potential',    desc: 'Unlock high-paying opportunities globally.', anim: 'anim-bounce' },
  { Icon: Zap,        title: 'Future-Proof Your Career', desc: 'Build skills that stay relevant in the AI era.', anim: 'anim-pulse' },
  { Icon: BookOpen,   title: 'Learn. Apply. Lead.',      desc: 'Practical learning that creates real impact.', anim: 'anim-float' },
];

const tableRows = [
  ['Real SOC Environment', false, true],
  ['Live Threat Data',     false, true],
  ['Industry Mentors',     false, true],
  ['Hands-On Labs',        false, true],
  ['Real-World Scenarios', false, true],
  ['Certification Prep',   true,  true],
  ['Career Support',       false, true],
];

function RevealSection({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; } },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

export default function Home() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="container-xl" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="badge-pill mb-4 animate-fade-in">
                <GraduationCap size={15} />
                AI & Cyber Career Academy
              </div>
              <h1 className="hero-title mb-4 animate-fade-up" style={{ color: '#fff' }}>
                LAND IN YOUR<br />
                <span className="highlight">HIGH PAYING</span><br />
                AI & CYBERSECURITY<br />
                JOB IN NEXT <span className="highlight">6 MONTHS</span>
              </h1>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 32, maxWidth: 500 }} className="animate-fade-up delay-100">
                Enterprise-Focused Training. Real-World Skills. Industry Exposure.<br />
                <span style={{ color: 'var(--orange)', fontWeight: 600 }}>We don't just teach. We transform careers.</span>
              </p>
              <div className="d-flex gap-3 flex-wrap animate-fade-up delay-200">
                <Link to="/soc-dfir" className="btn-orange">
                  Explore Courses <ArrowRight size={16} />
                </Link>
                <Link to="/why-globalsoc" className="btn-outline-orange">
                  Why GlobalSOC
                </Link>
              </div>
            </div>

            {/* Promise panel */}
            <div className="col-12 col-lg-6 animate-fade-up delay-300">
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 32 }}>
                <div style={{ marginBottom: 24 }}>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>YOUR FUTURE.</p>
                  <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--orange)' }}>OUR PROMISE.</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {promises.map((p, i) => (
                    <div key={i} className="promise-card">
                      <div className={`icon-wrap icon-sm ${p.anim}`} style={{ flexShrink: 0 }}>
                        <p.Icon size={18} strokeWidth={1.8} />
                      </div>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{p.title}</p>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <div className="stats-bar">
        <div className="container-xl">
          <div className="row g-0">
            {stats.map((s, i) => (
              <div key={i} className="col-6 col-md-4 col-lg" style={{ borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div className={`stat-item px-3 px-lg-4 ${s.anim}`}>
                  <div className="stat-icon-wrap">
                    <div className="icon-wrap icon-sm">
                      <s.Icon size={18} strokeWidth={1.8} />
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{s.label}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.sub}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TRAINING PROGRAMS ── */}
      <section className="section-dark" style={{ padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="badge-pill mb-3">Our Solution Modules</div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900, color: '#fff', marginBottom: 16, lineHeight: 1.15 }}>
                Master In-Demand<br />
                <span style={{ color: 'var(--orange)' }}>Cybersecurity & AI Skills</span>
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
                Five enterprise-grade programs purpose-built to address the AI security gaps and cybersecurity challenges.
              </p>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', marginTop: 10 }}>Your Future. Our Expertise.</p>
            </div>
          </RevealSection>

          <div className="row g-4 align-items-stretch">
            {modulesData.map((module, i) => (
              <div className="col-12 col-md-6 col-lg-4 d-flex" key={module.path}>
                <RevealSection delay={i * 80} className="w-100 d-flex flex-column h-100">
                  <div className="solution-module-card w-100 h-100">
                    <Link to={module.path} style={{ textDecoration: 'none', display: 'block' }}>
                      <div className="card-header">
                        <div className="icon-container">
                          <module.Icon size={24} strokeWidth={1.8} />
                        </div>
                        <span className="module-badge">{module.moduleNumber}</span>
                      </div>
                      <h4 className="card-title">{module.title}</h4>
                      <p className="card-subtitle">{module.subtitle}</p>
                      <p className="card-desc">{module.desc}</p>
                    </Link>

                    <div className="tags-container">
                      {module.bullets.map(b => (
                        <span key={b} className="tag-pill">
                          {b}
                        </span>
                      ))}
                    </div>

                    <div className="actions-container">
                      <Link to={`${module.path}#register`} className="btn-enquire">
                        Enquire Now <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY GLOBALSOC ── */}
      <section style={{ background: 'var(--bg-card)', padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="row align-items-center g-5">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Why Choose Us</div>
                <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 900, marginBottom: 20, color: '#fff' }}>
                  Unlike Traditional Training Programs
                </h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 32 }}>
                  We don't just teach theory. You work inside a real, live Security Operations Centre. Real data, real threats, real decisions — every session.
                </p>
                <Link to="/soc-dfir" className="btn-orange">
                  Start Your Journey <ArrowRight size={16} />
                </Link>
              </div>
              <div className="col-12 col-lg-7">
                <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-card)', borderRadius: 14, overflow: 'hidden' }}>
                  <table className="diff-table">
                    <thead>
                      <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <th style={{ color: 'var(--text-secondary)' }}>Feature</th>
                        <th style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Others</th>
                        <th style={{ textAlign: 'center', color: 'var(--orange)' }}>GlobalSOC</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map(([feature, others, us]) => (
                        <tr key={feature}>
                          <td style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>{feature}</td>
                          <td style={{ textAlign: 'center' }}>
                            {others
                              ? <CheckCircle size={18} style={{ color: 'var(--orange)', margin: '0 auto', display: 'block' }} />
                              : <XCircle size={18} style={{ color: 'rgba(255,255,255,0.2)', margin: '0 auto', display: 'block' }} />
                            }
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            {us
                              ? <CheckCircle size={18} style={{ color: 'var(--orange)', margin: '0 auto', display: 'block' }} className="anim-pulse" />
                              : <XCircle size={18} style={{ color: 'rgba(255,255,255,0.2)', margin: '0 auto', display: 'block' }} />
                            }
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" style={{ padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center">
              <div className="section-label mb-4">Take the Next Step</div>
              <h2 style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', fontWeight: 900, marginBottom: 20, lineHeight: 1.1, color: '#fff' }}>
                Your High-Paying<br />
                <span style={{ color: 'var(--orange)' }}>AI & Cybersecurity Career</span><br />
                Starts Here.
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
                Enterprise-Focused Training. Real-World Skills. Industry Exposure. We don't just teach. We transform careers.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <a href="#register" className="btn-orange" style={{ fontSize: 16, padding: '16px 40px' }}>
                  Register Interest <ArrowRight size={18} />
                </a>
                <Link to="/career-paths" className="btn-outline-orange" style={{ fontSize: 16, padding: '16px 40px' }}>
                  View Career Paths
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
