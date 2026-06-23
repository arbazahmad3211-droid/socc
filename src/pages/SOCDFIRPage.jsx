import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import {
  Eye, Search, Zap, Microscope, Monitor, Target, Settings2, Siren,
  Briefcase, Globe, Users, FlaskConical, Award, BookOpen,
  Shield, AlertTriangle, Activity, ArrowRight, ChevronRight,
  CheckCircle, XCircle, Home, ChevronRight as Breadcrumb,
} from 'lucide-react';

function RevealSection({ children, delay = 0 }) {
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
  return <div ref={ref}>{children}</div>;
}

const heroTags = [
  { Icon: Eye,        label: 'DETECT',     sub: 'Threats early and accurately' },
  { Icon: Search,     label: 'INVESTIGATE', sub: 'Incidents with confidence' },
  { Icon: Zap,        label: 'RESPOND',    sub: 'Fast, effective and decisive' },
  { Icon: Microscope, label: 'FORENSIC',   sub: 'Analyze evidence and uncover truth' },
];

const experiences = [
  { Icon: Monitor,   label: 'Threat Monitoring',   desc: 'Monitor real security events and alerts across systems.', anim: 'anim-pulse' },
  { Icon: Search,    label: 'Threat Investigation', desc: 'Investigate incidents from initial alert to root cause.', anim: 'anim-float' },
  { Icon: Target,    label: 'Threat Hunting',       desc: 'Proactively search for adversaries and anomalies.', anim: 'anim-glow' },
  { Icon: Settings2, label: 'Security Operations',  desc: 'Run the same operations as real SOC professionals.', anim: 'anim-spin' },
];

const benefits = [
  { Icon: Briefcase, label: 'Job-Ready Skills',       desc: 'Become a SOC Analyst, Incident Responder or DFIR Specialist.', anim: 'hover-bounce' },
  { Icon: Globe,     label: 'Real-World Training',    desc: 'Learn with real tools, real data and real security incidents.', anim: 'hover-float' },
  { Icon: Users,     label: 'Expert Mentors',         desc: 'Learn from active SOC professionals and incident responders.', anim: 'hover-float' },
  { Icon: FlaskConical, label: 'Practical Approach',  desc: 'Hands-on labs, case studies and scenario-based learning.', anim: 'hover-glow' },
  { Icon: Award,     label: 'Certification Paths',    desc: 'Prepare for CySA+, CEH, GCFE, GCIH & CHFI certifications.', anim: 'hover-bounce' },
];

const modules = [
  { num: '01', Icon: Shield,        title: 'SOC Fundamentals & Threat Landscape',                 week: 'Week 1',  bullets: ['SOC processes & architecture','Threat intelligence & IOCs','Alert triage & log management','SIEM tools fundamentals'] },
  { num: '02', Icon: Activity,      title: 'Network Security Monitoring & Traffic Analysis',       week: 'Week 2',  bullets: ['Packet capture & analysis','Network protocol analysis','Firewall & IDS/IPS analysis','MITRE ATT&CK mapping'] },
  { num: '03', Icon: Target,        title: 'Endpoint Detection & Threat Hunting',                 week: 'Week 3',  bullets: ['EDR tools & techniques','Endpoint log analysis','Threat hunting methodologies','Memory forensics basics'] },
  { num: '04', Icon: Microscope,    title: 'Digital Forensics & Analysis',                        week: 'Week 4–5',bullets: ['Chain of custody & evidence','Disk & file system forensics','Browser & artifact analysis','Reporting & documentation'] },
  { num: '05', Icon: Zap,           title: 'Incident Response & Recovery',                        week: 'Week 6',  bullets: ['NIST SP 800-61 IR process','Containment & eradication','Real-world incident simulation','Post-incident lessons learned'] },
  { num: '06', Icon: BookOpen,      title: 'Capstone, Case Studies & Certification Preparation',  week: 'Week 7–8+',bullets: ['Full SOC incident simulation','DFIR capstone case study','Certification exam prep','Portfolio & career strategy'] },
];

const industries = [
  { label: 'NIST',      sub: 'Cybersecurity Framework' },
  { label: 'MITRE',     sub: 'ATT&CK™' },
  { label: 'NIST',      sub: 'SP 800-61 Incident Response' },
  { label: 'NIST',      sub: 'SP 800-86 Forensics Guide' },
  { label: 'EC-COUNCIL', sub: 'Methodologies' },
  { label: 'SANS',      sub: 'Methodologies' },
];

const careers = [
  'SOC Analyst','Incident Responder','DFIR Specialist','Threat Hunter',
  'Security Operations Engineer','Malware Analyst','Security Analyst',
];

const whoFor = [
  { Icon: Monitor, label: 'IT & System Administrators' },
  { Icon: BookOpen, label: 'Fresh Graduates' },
  { Icon: Shield,   label: 'Cybersecurity Enthusiasts' },
  { Icon: Zap,      label: 'Career Changers' },
  { Icon: Activity, label: 'Security Professionals' },
  { Icon: Globe,    label: 'Network Engineers' },
];

const alerts = [
  { label: 'Multiple failed logins', time: '10:23 AM', type: 'CRITICAL' },
  { label: 'Malware detected', time: '10:31 AM', type: 'HIGH' },
  { label: 'Suspicious PowerShell activity', time: '10:33 AM', type: 'HIGH' },
  { label: 'Data exfiltration detected', time: '10:37 AM', type: 'CRITICAL' },
];

export default function SOCDFIRPage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="page-hero">
        <div className="container-xl">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
                <div className="badge-pill"><Shield size={13} /> Professional Certificate Program</div>
                <div className="live-badge"><div className="live-dot" /> LIVE SOC</div>
              </div>
              <nav style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}><Home size={12} />Home</Link>
                <Breadcrumb size={12} /><span>Courses</span>
                <Breadcrumb size={12} /><span style={{ color: 'var(--orange)' }}>SOC + DFIR Specialist</span>
              </nav>
              <h1 style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', fontWeight: 900, lineHeight: 1.05, marginBottom: 24, color: '#fff' }}>
                SOC + DFIR<br /><span style={{ color: 'var(--orange)' }}>SPECIALIST</span>
              </h1>
              <h2 style={{ fontSize: 'clamp(16px, 2.2vw, 24px)', fontWeight: 700, color: '#fff', marginBottom: 6, lineHeight: 1.3 }}>
                TRAIN INSIDE A <span style={{ color: 'var(--orange)' }}>LIVE SOC.</span>
              </h2>
              <h3 style={{ fontSize: 'clamp(14px, 1.8vw, 20px)', fontWeight: 600, color: 'rgba(255,255,255,0.5)', marginBottom: 24, lineHeight: 1.3 }}>
                NOT A CLASSROOM. NOT A SIMULATION.
              </h3>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 32, maxWidth: 520 }}>
                Master Security Operations, Threat Detection, Incident Response and Digital Forensics inside a real Security Operations Centre used by professionals every day.
              </p>
              <div className="d-flex gap-3 flex-wrap mb-5">
                <a href="#register" className="btn-orange">REGISTER INTEREST <ArrowRight size={16} /></a>
              </div>
              {/* Tag row */}
              <div className="d-flex gap-4 flex-wrap">
                {heroTags.map(t => (
                  <div key={t.label} style={{ textAlign: 'center' }}>
                    <div className="icon-wrap icon-sm anim-float mx-auto mb-2"><t.Icon size={16} strokeWidth={1.8} /></div>
                    <p style={{ fontSize: 11, fontWeight: 800, color: 'var(--orange)', letterSpacing: '1px', marginBottom: 2 }}>{t.label}</p>
                    <p style={{ fontSize: 10, color: 'var(--text-muted)', maxWidth: 80, lineHeight: 1.3 }}>{t.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* SOC Dashboard */}
            <div className="col-12 col-lg-6">
              <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 28 }}>
                <div className="d-flex align-items-center gap-2 mb-4">
                  <div className="live-badge"><div className="live-dot" />LIVE THREAT MAP</div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginLeft: 'auto' }}>GlobalSOC Operations Centre</span>
                </div>
                <div style={{ background: '#07070f', borderRadius: 10, padding: 18, marginBottom: 16, fontFamily: 'monospace', fontSize: 11 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                    <Siren size={13} style={{ color: '#ff4444' }} className="anim-pulse" />
                    <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '1px' }}>HIGH SEVERITY ALERTS</span>
                  </div>
                  {alerts.map((a, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <AlertTriangle size={11} style={{ color: a.type === 'CRITICAL' ? '#ff4444' : '#ff8800', flexShrink: 0 }} />
                        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>{a.label}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <span style={{ color: a.type === 'CRITICAL' ? '#ff4444' : '#ff8800', fontSize: 10, fontWeight: 700 }}>{a.type}</span>
                        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11 }}>{a.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {experiences.map(e => (
                    <div key={e.label} style={{ background: 'rgba(255,102,0,0.06)', border: '1px solid rgba(255,102,0,0.15)', borderRadius: 8, padding: '14px 14px' }}>
                      <div className={`icon-wrap icon-sm mb-2 ${e.anim}`}><e.Icon size={15} strokeWidth={1.8} /></div>
                      <p style={{ fontSize: 12, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{e.label}</p>
                      <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.4 }}>{e.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section style={{ background: 'var(--bg-card)', padding: '64px 0' }}>
        <div className="container-xl">
          <div className="row g-3">
            {benefits.map((b, i) => (
              <div key={i} className="col-6 col-md-4 col-lg">
                <RevealSection delay={i * 60}>
                  <div className={`text-center p-4 ${b.anim}`}>
                    <div className="icon-wrap icon-md mx-auto mb-3"><b.Icon size={22} strokeWidth={1.8} /></div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{b.label}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{b.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REAL EXPERIENCE ── */}
      <section style={{ background: 'var(--bg-primary)', padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Experience the Real SOC</div>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 42px)', fontWeight: 900, marginBottom: 16, lineHeight: 1.1, color: '#fff' }}>
                You're Not Learning About Attacks.<br />
                <span style={{ color: 'var(--orange)' }}>You're Working Where They Happen.</span>
              </h2>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 640, margin: '0 auto', lineHeight: 1.7 }}>
                Unlike traditional training that relies on simulations, you'll work in our live SOC environment — the same investigations and incident response workflows used by security professionals every day.
              </p>
            </div>
          </RevealSection>
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-7">
              <RevealSection>
                <div style={{ background: '#07070f', border: '1px solid rgba(255,102,0,0.2)', borderRadius: 14, padding: 24 }}>
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <div className="live-badge"><div className="live-dot" />LIVE SOC</div>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>GlobalSOC Operations Centre</span>
                  </div>
                  <div className="row g-3 mb-3">
                    {[{ l: 'ACTIVE ALERTS', v: '24', c: '#ff4444', sub: '↑ 3 critical' }, { l: 'THREAT ACTIVITY', v: '87%', c: 'var(--orange)', sub: 'Geo: US, EU, APAC' }].map(m => (
                      <div key={m.l} className="col-6">
                        <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 8, padding: 14 }}>
                          <p style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6, letterSpacing: '1px' }}>{m.l}</p>
                          <p style={{ fontSize: 28, fontWeight: 900, color: m.c, marginBottom: 2 }}>{m.v}</p>
                          <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{m.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {[
                    { label: 'Brute Force Attempt — 185.34.12.8', time: '10:23 AM', sev: 'CRITICAL' },
                    { label: 'Ransomware signature — Endpoint-47', time: '10:31 AM', sev: 'HIGH' },
                    { label: 'Lateral movement — HR Network', time: '10:38 AM', sev: 'HIGH' },
                    { label: 'C2 Beacon — outbound:443', time: '10:44 AM', sev: 'MEDIUM' },
                  ].map((a, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: a.sev === 'CRITICAL' ? '#ff4444' : a.sev === 'HIGH' ? '#ff8800' : '#ffcc00', flexShrink: 0 }} />
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: 'monospace' }}>{a.label}</span>
                      </div>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace' }}>{a.time}</span>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>
            <div className="col-12 col-lg-5">
              <RevealSection delay={100}>
                {experiences.map((e, i) => (
                  <div key={i} className="feature-item">
                    <div className={`icon-wrap icon-sm ${e.anim}`}><e.Icon size={18} strokeWidth={1.8} /></div>
                    <div>
                      <p style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{e.label}</p>
                      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{e.desc}</p>
                    </div>
                  </div>
                ))}
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES DIFFERENT ── */}
      <section style={{ background: 'var(--bg-card)', padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Competitive Advantage</div>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
                What Makes GlobalSOC <span style={{ color: 'var(--orange)' }}>Different?</span>
              </h2>
            </div>
          </RevealSection>
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-6">
              <RevealSection>
                <h5 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '1px', textTransform: 'uppercase' }}>Traditional Training</h5>
                {['Sample datasets & test environments','Theory-heavy, simulation-based','No real threat exposure','Learning about security','Content-focused curriculum'].map(item => (
                  <div key={item} className="compare-row">
                    <XCircle size={18} style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>{item}</span>
                  </div>
                ))}
              </RevealSection>
            </div>
            <div className="col-12 col-lg-6">
              <RevealSection delay={80}>
                <div className="highlight-box">
                  <h5 style={{ fontSize: 13, fontWeight: 700, color: 'var(--orange)', marginBottom: 16, letterSpacing: '1px', textTransform: 'uppercase' }}>GlobalSOC Academy</h5>
                  {['Operational security data — real threats','Hands-on in a live SOC environment','Real incidents investigated daily','Doing real security operations','Outcomes & career-focused'].map(item => (
                    <div key={item} className="compare-row">
                      <CheckCircle size={18} style={{ color: 'var(--orange)', flexShrink: 0 }} className="anim-pulse" />
                      <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </RevealSection>
            </div>
          </div>
          <RevealSection delay={100}>
            <div style={{ marginTop: 40, padding: 28, background: 'rgba(255,255,255,0.02)', borderRadius: 12, border: '1px solid var(--border-card)', textAlign: 'center' }}>
              <p style={{ fontSize: 18, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Certification Proves Knowledge.</p>
              <p style={{ fontSize: 20, fontWeight: 900, color: 'var(--orange)' }}>Experience Proves Capability.</p>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 12 }}>We don't just prepare you for a test. We prepare you for the real world.</p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── MODULES ── */}
      <section style={{ background: 'var(--bg-primary)', padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">The Complete Learning Journey</div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
                6 Modules. <span style={{ color: 'var(--orange)' }}>Progressive Mastery.</span>
              </h2>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto' }}>
                From SOC fundamentals to advanced digital forensics — built on industry frameworks and real-world scenarios.
              </p>
            </div>
          </RevealSection>
          <div className="row g-4">
            {modules.map((mod, i) => (
              <div key={mod.num} className="col-12 col-md-6 col-xl-4">
                <RevealSection delay={i * 60}>
                  <div className="module-card" style={{ height: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                      <div className="icon-wrap icon-sm hover-glow"><mod.Icon size={16} strokeWidth={1.8} /></div>
                      <span className="module-number">MODULE {mod.num}</span>
                    </div>
                    <h4 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12, lineHeight: 1.3, color: '#fff' }}>{mod.title}</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                      {mod.bullets.map(b => (
                        <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                          <ChevronRight size={12} style={{ color: 'var(--orange)', flexShrink: 0 }} />{b}
                        </li>
                      ))}
                    </ul>
                    <span className="module-week">{mod.week}</span>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
          {/* Frameworks */}
          <RevealSection delay={100}>
            <div style={{ marginTop: 56, paddingTop: 32, borderTop: '1px solid var(--border-card)' }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 24 }}>Frameworks You Will Master</p>
              <div className="d-flex align-items-center justify-content-center flex-wrap gap-3">
                {industries.map(ind => (
                  <div key={ind.sub} className="industry-badge hover-float" style={{ minWidth: 100 }}>
                    <span className="badge-title">{ind.label}</span>
                    <span className="badge-sub">{ind.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── CAREERS ── */}
      <section style={{ background: 'var(--bg-card)', padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Career Opportunities</div>
                <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
                  High Growth.<br /><span style={{ color: 'var(--orange)' }}>High Impact Future.</span>
                </h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 28 }}>
                  SOC and DFIR professionals are among the most in-demand specialists in cybersecurity.
                </p>
                <a href="#register" className="btn-orange">Register Interest <ArrowRight size={15} /></a>
              </div>
              <div className="col-12 col-lg-7">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {careers.map(c => (
                    <div key={c} className="career-badge hover-bounce">
                      <Shield size={13} style={{ color: 'var(--orange)' }} />{c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── WHO IS THIS FOR ── */}
      <section style={{ background: 'var(--bg-primary)', padding: '88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Who Is This Program For?</div>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
                Built for Real-World <span style={{ color: 'var(--orange)' }}>Impact</span>
              </h2>
            </div>
          </RevealSection>
          <div className="row g-3 justify-content-center">
            {whoFor.map((w, i) => (
              <div key={w.label} className="col-6 col-md-4 col-lg-2">
                <RevealSection delay={i * 50}>
                  <div className="audience-card">
                    <div className="audience-icon hover-float"><w.Icon size={24} strokeWidth={1.8} /></div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)', lineHeight: 1.4 }}>{w.label}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" style={{ padding: '88px 0' }} id="cta-enroll">
        <div className="container-xl">
          <RevealSection>
            <div className="text-center">
              <div className="section-label mb-4">Begin Your SOC Career</div>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 50px)', fontWeight: 900, marginBottom: 16, lineHeight: 1.1, color: '#fff' }}>
                TRAIN INSIDE A <span style={{ color: 'var(--orange)' }}>LIVE SOC.</span><br />
                NOT A CLASSROOM. NOT A SIMULATION.
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
                Take control of your cybersecurity career. Build a secure future inside a real Security Operations Centre.
              </p>
              <div className="d-flex align-items-center justify-content-center flex-wrap gap-3 mb-5">
                {['Live SOC Training','Live Data & Threats','Hands-On Labs','Industry Recognised','Career Transformation'].map(t => (
                  <span key={t} className="tech-chip"><CheckCircle size={12} style={{ color: 'var(--orange)' }} />{t}</span>
                ))}
              </div>
              <a href="#register" className="btn-orange" style={{ fontSize: 16, padding: '16px 40px' }}>
                REGISTER INTEREST <ArrowRight size={18} />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
