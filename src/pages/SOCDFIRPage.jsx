import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import {
  Eye, Search, Zap, Microscope, Monitor, Target, Settings2, Siren,
  Briefcase, Globe, Users, FlaskConical, Award, BookOpen,
  Shield, AlertTriangle, Activity, ArrowRight, ChevronRight,
  CheckCircle, XCircle, Home, ChevronRight as Breadcrumb, Lock, Calendar, Trophy,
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
  { iconPath: '/assets/Images/detect-icon.png',      label: 'DETECT',      sub: 'Threats early and accurately' },
  { iconPath: '/assets/Images/investigate-icon.png', label: 'INVESTIGATE', sub: 'Incidents with confidence' },
  { iconPath: '/assets/Images/respond-icon.png',     label: 'RESPOND',     sub: 'Fast, effective and decisive' },
  { iconPath: '/assets/Images/forensic-icon.png',    label: 'FORENSIC',    sub: 'Analyze evidence and uncover truth' },
];

const experiences = [
  { Icon: Monitor,   label: 'Threat Monitoring',   desc: 'Monitor real security events and alerts across systems.', anim: 'anim-pulse' },
  { Icon: Search,    label: 'Threat Investigation', desc: 'Investigate incidents from initial alert to root cause.', anim: 'anim-float' },
  { Icon: Target,    label: 'Threat Hunting',       desc: 'Proactively search for adversaries and anomalies.', anim: 'anim-glow' },
  { Icon: Settings2, label: 'Security Operations',  desc: 'Run the same operations as real SOC professionals.', anim: 'anim-spin' },
];

const benefits = [
  { iconPath: '/assets/Images/benefit-job-ready-icon.png',    label: 'Job-Ready Skills',       desc: 'Become a SOC Analyst, Incident Responder or DFIR Specialist.', anim: 'hover-bounce' },
  { iconPath: '/assets/Images/benefit-real-world-icon.png',   label: 'Real-World Training',    desc: 'Learn with real tools, real data and real security incidents.', anim: 'hover-float' },
  { iconPath: '/assets/Images/benefit-mentors-icon.png',      label: 'Expert Mentors',         desc: 'Learn from active SOC professionals and incident responders.', anim: 'hover-float' },
  { iconPath: '/assets/Images/benefit-practical-icon.png',    label: 'Practical Approach',     desc: 'Hands-on labs, case studies and scenario-based learning.', anim: 'hover-glow' },
  { iconPath: '/assets/Images/benefit-certification-icon.png', label: 'Certification Paths',    desc: 'Prepare for CySA+, CEH, GCFE, GCIH & CHFI certifications.', anim: 'hover-bounce' },
];

const modules = [
  { num: '01', iconPath: '/assets/Images/module-01-icon.png', img: '/assets/Images/soc-dashboard.png',  title: 'SOC Fundamentals & Threat Landscape',                week: 'Week 1', desc: 'Build the foundation of SOC operations, understand threat landscape and intelligence.',               bullets: ['SOC roles, processes & architecture','SIEM fundamentals & log management','Threat intelligence lifecycle','MITRE ATT&CK framework','Alert triage & escalation'] },
  { num: '02', iconPath: '/assets/Images/module-02-icon.png', img: null,                                  title: 'Network Security Monitoring & Traffic Analysis',      week: 'Week 2', desc: 'Monitor networks, analyze traffic and detect malicious activity in real time.',                       bullets: ['Network protocols & packet analysis','IDS/IPS monitoring & tuning','Firewall, proxy & VPN log analysis','Anomaly detection techniques','MITRE ATT&CK mapping'] },
  { num: '03', iconPath: '/assets/Images/module-03-icon.png', img: null,                                  title: 'Endpoint Detection & Threat Hunting',                 week: 'Week 3', desc: 'Detect, hunt and analyze threats on endpoints using industry-leading tools.',                       bullets: ['EDR platforms & telemetry analysis','Malware analysis (static & dynamic)','Memory forensics with Volatility','YARA rules & IOC identification','Proactive threat hunting'] },
  { num: '04', iconPath: '/assets/Images/module-04-icon.png', img: null,                                  title: 'Digital Forensics & Analysis',                        week: 'Week 4', desc: 'Conduct forensically sound investigations and analyze digital evidence.',                          bullets: ['Forensic process & methodology','Disk imaging & file system analysis','Memory forensics & artifact analysis','Timeline analysis & log correlation','Chain of custody & reporting'] },
  { num: '05', iconPath: '/assets/Images/module-05-icon.png', img: null,                                  title: 'Incident Response & Recovery',                        week: 'Week 5', desc: 'Master the full incident response lifecycle using the NIST framework.',                          bullets: ['NIST SP 800-61 incident lifecycle','Containment, eradication & recovery','Ransomware & BEC response','Cloud incident response','Post-incident reporting & lessons learned'] },
  { num: '06', iconPath: '/assets/Images/module-06-icon.png', img: null,                                  title: 'Capstone, Case Studies & Certification Preparation',  week: 'Week 6', desc: 'Apply your skills in real-world scenarios and prepare for leading certifications.',               bullets: ['End-to-end capstone investigation','Real-world case studies & analysis','Report writing & presentation','Cert mapping: CySA+, CEH, GCFE, GCIH & CHFI'] },
];

const industries = [
  { label: 'NIST',      sub: 'Cybersecurity Framework' },
  { label: 'MITRE',     sub: 'ATT&CK™' },
  { label: 'NIST',      sub: 'SP 800-61 Incident Response' },
  { label: 'NIST',      sub: 'SP 800-86 Forensics Guide' },
  { label: 'EC-COUNCIL', sub: 'Methodologies' },
  { label: 'SANS',      sub: 'Methodologies' },
];


const alerts = [
  { label: 'Multiple failed logins', time: '10:23 AM', type: 'CRITICAL' },
  { label: 'Malware detected', time: '10:31 AM', type: 'HIGH' },
  { label: 'Suspicious PowerShell activity', time: '10:33 AM', type: 'HIGH' },
  { label: 'Data exfiltration detected', time: '10:37 AM', type: 'CRITICAL' },
];

const incidentsList = [
  { sev:'HIGH',   sevColor:'#ff4444', name:'Brute Force Attack',    src:'185.199.108.23', time:'10:24:15' },
  { sev:'HIGH',   sevColor:'#ff4444', name:'Suspicious PowerShell', src:'10.0.0.45',      time:'10:21:07' },
  { sev:'MEDIUM', sevColor:'#ff8800', name:'Impossible Travel',     src:'172.16.5.10',    time:'10:17:32' },
  { sev:'MEDIUM', sevColor:'#ff8800', name:'Privilege Escalation',  src:'192.168.1.77',   time:'10:16:09' },
  { sev:'LOW',    sevColor:'#ffcc00', name:'Malware Detected',      src:'10.0.0.58',      time:'10:12:50' },
];

const recentAlertsList = [
  { time:'2026-06-08 10:24:15', sev:'HIGH',   msg:'Brute Force Attack Detected from 185.199.108.23' },
  { time:'2026-06-08 10:22:07', sev:'HIGH',   msg:'Suspicious PowerShell Execution on WIN-DC-02' },
  { time:'2026-06-08 10:17:21', sev:'MEDIUM', msg:'Impossible Travel Detected for user: jsmith' },
  { time:'2026-06-08 10:14:09', sev:'MEDIUM', msg:'Privilege Escalation Attempt on Server:192.168.1.77' },
  { time:'2026-06-08 10:12:50', sev:'LOW',    msg:'Malware Detected: Trojan.GenericKD.603761' },
];

const attackSourcesList = [
  { ip:'185.199.108.23', count:1245, pct:100 },
  { ip:'103.21.244.0',   count:865,  pct:69  },
  { ip:'172.16.5.10',    count:452,  pct:36  },
  { ip:'192.168.1.77',   count:221,  pct:18  },
  { ip:'10.0.0.45',      count:189,  pct:15  },
];

const whatYouExperience = [
  { iconPath: '/assets/Images/threat-monitoring-icon.png',      title:'Threat Monitoring',      desc:'Monitor real security events and alerts across networks, endpoints, cloud and applications.' },
  { iconPath: '/assets/Images/incident-investigation-icon.png', title:'Incident Investigation', desc:'Investigate incidents from initial alert to root cause and timeline reconstruction.' },
  { iconPath: '/assets/Images/digital-forensics-icon.png',      title:'Digital Forensics',      desc:'Analyze systems, evidence and attack artefacts using industry-grade forensics tools.' },
  { iconPath: '/assets/Images/threat-hunting-icon.png',         title:'Threat Hunting',         desc:'Hunt for hidden threats and attacker behavior using MITRE ATT&CK frameworks.' },
  { iconPath: '/assets/Images/security-operations-icon.png',    title:'Security Operations',    desc:'Understand how a real SOC operates, collaborates and responds to security incidents.' },
];

export default function SOCDFIRPage() {
  const attackRef = useRef(null);
  const [attackAnimated, setAttackAnimated] = useState(false);
  const [activeDiffTab, setActiveDiffTab] = useState('gs');

  useEffect(() => {
    const el = attackRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setAttackAnimated(true); observer.disconnect(); } },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const headingRef = useRef(null);
  const [headingVisible, setHeadingVisible] = useState(false);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setHeadingVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const diffRef = useRef(null);
  const [diffVisible, setDiffVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const el = diffRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setDiffVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', overflow: 'hidden', background: '#000' }}>

        {/* ── Two-column: left dark | right image ── */}
        <div className="soc-hero-inner" style={{ display: 'flex', alignItems: 'stretch', minHeight: 520 }}>

          {/* LEFT — solid dark bg, text */}
          <div className="soc-hero-left" style={{ flex: '0 0 52%', background: '#000', padding: '40px 40px 40px 90px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2 }}>

            {/* Breadcrumb */}
            <nav className="soc-hero-line" style={{ animationDelay: '0ms', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
              <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}><Home size={12} />Home</Link>
              <Breadcrumb size={12} /><span>Courses</span>
              <Breadcrumb size={12} /><span style={{ color: 'var(--orange)' }}>SOC + DFIR Specialist</span>
            </nav>

            {/* Badge */}
            <div className="soc-hero-line" style={{ animationDelay: '80ms', marginBottom: 18 }}>
              <div className="badge-pill"><Shield size={13} /> Professional Certificate Program</div>
            </div>

            {/* Heading */}
            <h1 style={{ fontSize: 'clamp(48px, 6.5vw, 86px)', fontWeight: 900, lineHeight: 0.95, marginBottom: 14, color: '#fff', textTransform: 'uppercase' }}>
              <span className="soc-hero-line" style={{ animationDelay: '160ms' }}>SOC + DFIR</span><br />
              <span className="soc-hero-line" style={{ animationDelay: '280ms', color: 'var(--orange)' }}>SPECIALIST</span>
            </h1>

            {/* Tagline */}
            <h2 style={{ fontSize: 'clamp(16px, 1.9vw, 24px)', fontWeight: 800, color: '#fff', marginBottom: 2, lineHeight: 1.35 }}>
              <span className="soc-hero-line" style={{ animationDelay: '380ms' }}>TRAIN INSIDE A <span style={{ color: 'var(--orange)' }}>LIVE SOC.</span></span>
            </h2>
            <h3 style={{ fontSize: 'clamp(14px, 1.6vw, 20px)', fontWeight: 700, color: '#fff', marginBottom: 16, lineHeight: 1.35 }}>
              <span className="soc-hero-line" style={{ animationDelay: '460ms' }}>NOT A CLASSROOM. NOT A SIMULATION.</span>
            </h3>

            {/* Divider */}
            <div className="soc-hero-line" style={{ animationDelay: '530ms', height: 1, background: 'rgba(255,255,255,0.15)', marginBottom: 16, width: '90%' }} />

            {/* Description */}
            <p className="soc-hero-line" style={{ animationDelay: '590ms', fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.75, marginBottom: 24, maxWidth: 460 }}>
              Master Security Operations, Threat Detection, Incident Response and Digital Forensics inside a real Security Operations Centre used by professionals every day.
            </p>

            {/* Feature tags — single row */}
            <div className="soc-hero-line soc-hero-tags" style={{ animationDelay: '660ms', display: 'flex', gap: 16, flexWrap: 'nowrap', width: '100%' }}>
              {heroTags.map((t, idx) => (
                <div key={t.label} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  minWidth: 0,
                  flex: '1 1 auto',
                  borderRight: idx < heroTags.length - 1 ? '1px solid rgba(255,255,255,0.15)' : 'none',
                  paddingRight: idx < heroTags.length - 1 ? 16 : 0,
                }}>
                  {/* Icon & Heading in Same Row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
                    <div className="icon-wrap icon-sm" style={{ flexShrink: 0, width: 60, height: 60, background: 'transparent', border: 'none' }}>
                      <img
                        src={t.iconPath}
                        alt={t.label}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <p style={{ fontSize: 12, fontWeight: 800, color: 'var(--orange)', letterSpacing: '0.8px', margin: 0, whiteSpace: 'nowrap' }}>{t.label}</p>
                  </div>
                  {/* Subtext aligned under Heading */}
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 1.4, margin: 0, paddingLeft: 72 }}>{t.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — image only */}
          <div className="soc-hero-right" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <img
              src="/assets/Images/soc-dashboard.png"
              alt="Live SOC"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
            />
            {/* Blend edge with left dark column */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #000 0%, rgba(0,0,0,0.3) 15%, transparent 35%)' }} />

            {/* BUILT ON INDUSTRY STANDARDS — bottom of right column */}
            <div className="soc-industry-panel" style={{
              position: 'absolute', bottom: 24, right: 0, zIndex: 3,
              background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,102,0,0.35)', borderRadius: '10px 0 0 10px', padding: '14px 18px',
            }}>
              <p style={{ fontSize: 10, fontWeight: 800, letterSpacing: '2px', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: 10 }}>
                BUILT ON INDUSTRY STANDARDS
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {industries.map(ind => (
                  <div key={ind.sub} style={{
                    padding: '6px 12px', background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)', borderRadius: 5, textAlign: 'center',
                  }}>
                    <p style={{ fontSize: 11, fontWeight: 900, color: '#fff', marginBottom: 1 }}>{ind.label}</p>
                    <p style={{ fontSize: 8, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{ind.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BENEFITS BAR ── */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.9)' }}>
          <div className="soc-benefits-bar" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', padding: '0 40px' }}>
            {benefits.map((b, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'flex-start', gap: 12, padding: '20px 16px',
                borderRight: i < benefits.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}>
                <div className="icon-wrap icon-sm" style={{ flexShrink: 0, width: 44, height: 44, background: 'transparent', border: 'none' }}>
                  <img
                    src={b.iconPath}
                    alt={b.label}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 800, color: '#fff', marginBottom: 3 }}>{b.label}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REAL EXPERIENCE ── */}
      <section className="soc-section-experience" style={{ background: '#05080f', borderTop: '2px solid rgba(255,102,0,0.35)', padding: '18px 40px 0' }}>

        {/* Centered Header */}
        <div ref={headingRef} style={{ textAlign: 'center', marginBottom: 14 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '4px 14px', marginBottom: 8,
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(28px)',
            filter: headingVisible ? 'blur(0px)' : 'blur(4px)',
            transition: 'opacity 0.65s ease 0ms, transform 0.65s ease 0ms, filter 0.65s ease 0ms',
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--orange)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Experience the Real SOC</span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 3.4vw, 46px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: 2,
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(32px)',
            filter: headingVisible ? 'blur(0px)' : 'blur(5px)',
            transition: 'opacity 0.7s ease 120ms, transform 0.7s ease 120ms, filter 0.7s ease 120ms',
          }}>
            You're Not Learning About Attacks.
          </h2>
          <h2 className="text-orange" style={{
            fontSize: 'clamp(34px, 4.6vw, 60px)', fontWeight: 900, lineHeight: 1.05, marginBottom: 12,
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(32px)',
            filter: headingVisible ? 'blur(0px)' : 'blur(5px)',
            transition: 'opacity 0.7s ease 260ms, transform 0.7s ease 260ms, filter 0.7s ease 260ms',
          }}>
            You're Working Where They Happen.
          </h2>
          <p style={{
            fontSize: 15, color: 'rgba(255,255,255,0.5)', maxWidth: 620, margin: '0 auto', lineHeight: 1.65,
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(24px)',
            filter: headingVisible ? 'blur(0px)' : 'blur(4px)',
            transition: 'opacity 0.65s ease 400ms, transform 0.65s ease 400ms, filter 0.65s ease 400ms',
          }}>
            Unlike traditional training providers that rely on simulations and sample datasets,
            GlobalSOC gives you exposure to real-world security operations,
            investigations and incident response workflows used by security professionals every day.
          </p>
        </div>

        <div className="soc-real-exp-layout" style={{ display: 'flex', gap: 28, alignItems: 'flex-start', position: 'relative' }}>

          {/* LEFT — SOC Dashboard */}
          <div className="soc-dashboard-panel" style={{ flex: '0 0 56%', background: '#0a0a14', border: '1px solid rgba(255,102,0,0.12)', borderRadius: 14, overflow: 'hidden' }}>

            {/* Header */}
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff4444' }} className="anim-pulse" />
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', letterSpacing: '2px', fontFamily: 'monospace' }}>LIVE THREAT MAP</span>
              <span style={{ marginLeft: 'auto', fontSize: 9, color: 'rgba(255,255,255,0.2)', fontFamily: 'monospace' }}>GlobalSOC Operations Centre</span>
            </div>

            {/* World Map + Active Incidents */}
            <div className="soc-map-incidents" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {/* World Map */}
              <div style={{ height: 130, background: '#060a10', position: 'relative', overflow: 'hidden', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                <img
                  src="/assets/Images/threat-map.png"
                  alt="Global Threat Map"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                />
                <div style={{ position:'absolute',bottom:6,left:10,fontSize:8,color:'rgba(255,255,255,0.2)',letterSpacing:'1px',fontFamily:'monospace' }}>GLOBAL THREAT MAP — LIVE</div>
              </div>

              {/* Active Incidents */}
              <div style={{ padding: '12px 14px' }}>
                <p style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '1.5px', marginBottom: 8, fontFamily:'monospace' }}>ACTIVE INCIDENTS</p>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      {['SECURITY','INCIDENT NAME','SOURCE','TIME'].map(h => (
                        <th key={h} style={{ fontSize:8,color:'rgba(255,255,255,0.25)',fontWeight:600,padding:'3px 4px',textAlign:'left',letterSpacing:'0.5px' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {incidentsList.map((inc,i) => (
                      <tr key={i} style={{ borderBottom:'1px solid rgba(255,255,255,0.03)' }}>
                        <td style={{ padding:'5px 4px' }}>
                          <span style={{ fontSize:8,fontWeight:700,color:inc.sevColor,background:`${inc.sevColor}22`,padding:'2px 5px',borderRadius:3,fontFamily:'monospace' }}>{inc.sev}</span>
                        </td>
                        <td style={{ fontSize:9,color:'rgba(255,255,255,0.65)',padding:'5px 4px',fontFamily:'monospace' }}>{inc.name}</td>
                        <td style={{ fontSize:8,color:'rgba(255,255,255,0.35)',padding:'5px 4px',fontFamily:'monospace' }}>{inc.src}</td>
                        <td style={{ fontSize:8,color:'rgba(255,255,255,0.3)',padding:'5px 4px',fontFamily:'monospace' }}>{inc.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Threat Activity | Alert Breakdown | Top Attack Sources */}
            <div className="soc-threat-row" style={{ display:'grid', gridTemplateColumns:'1fr 0.75fr 1fr', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
              {/* Threat Activity */}
              <div style={{ padding:'6px 10px', borderRight:'1px solid rgba(255,255,255,0.05)' }}>
                <p style={{ fontSize:9,color:'rgba(255,255,255,0.25)',letterSpacing:'1.5px',marginBottom:4,fontFamily:'monospace' }}>THREAT ACTIVITY (24H)</p>
                <svg width="100%" height="38" viewBox="0 0 200 55" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2196f3" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#2196f3" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,50 20,44 35,28 50,33 65,13 80,23 95,18 110,33 125,8 140,22 155,16 170,28 185,20 200,26 200,55 0,55" fill="url(#tg)" />
                  <polyline points="0,50 20,44 35,28 50,33 65,13 80,23 95,18 110,33 125,8 140,22 155,16 170,28 185,20 200,26" fill="none" stroke="#2196f3" strokeWidth="1.5" />
                </svg>
                <div style={{ display:'flex',justifyContent:'space-between',fontSize:7,color:'rgba(255,255,255,0.2)',marginTop:2,fontFamily:'monospace' }}>
                  {['00:00','06:00','12:00','18:00','24:00'].map(t=><span key={t}>{t}</span>)}
                </div>
              </div>

              {/* Alert Breakdown */}
              <div style={{ padding:'6px 10px', borderRight:'1px solid rgba(255,255,255,0.05)' }}>
                <p style={{ fontSize:9,color:'rgba(255,255,255,0.25)',letterSpacing:'1.5px',marginBottom:4,fontFamily:'monospace' }}>ALERT BREAKDOWN</p>
                <div style={{ display:'flex',alignItems:'center',gap:8 }}>
                  <div style={{ width:52,height:52,borderRadius:'50%',background:'conic-gradient(#ff4444 0% 28%,#ff8800 28% 69%,#ffcc00 69% 90%,#4caf50 90% 100%)',flexShrink:0,position:'relative' }}>
                    <div style={{ position:'absolute',inset:8,borderRadius:'50%',background:'#0a0a14',display:'flex',alignItems:'center',justifyContent:'center' }}>
                      <span style={{ fontSize:7,fontWeight:700,color:'#fff',fontFamily:'monospace' }}>2,784</span>
                    </div>
                  </div>
                  <div style={{ fontSize:8,display:'flex',flexDirection:'column',gap:3 }}>
                    {[{c:'#ff4444',l:'High',p:'28%'},{c:'#ff8800',l:'Medium',p:'41%'},{c:'#ffcc00',l:'Low',p:'21%'},{c:'#4caf50',l:'Info',p:'10%'}].map(x=>(
                      <div key={x.l} style={{ display:'flex',alignItems:'center',gap:4 }}>
                        <div style={{ width:5,height:5,borderRadius:'50%',background:x.c }} />
                        <span style={{ color:'rgba(255,255,255,0.45)',fontFamily:'monospace' }}>{x.l}</span>
                        <span style={{ color:'rgba(255,255,255,0.25)',marginLeft:4,fontFamily:'monospace' }}>{x.p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Attack Sources */}
              <div ref={attackRef} style={{ padding:'6px 10px' }}>
                <p style={{ fontSize:9,color:'rgba(255,255,255,0.25)',letterSpacing:'1.5px',marginBottom:4,fontFamily:'monospace' }}>TOP ATTACK SOURCES</p>
                {attackSourcesList.map((s,i)=>(
                  <div key={i} style={{ marginBottom:3 }}>
                    <div style={{ display:'flex',justifyContent:'space-between',fontSize:8,color:'rgba(255,255,255,0.4)',marginBottom:2,fontFamily:'monospace' }}>
                      <span>{s.ip}</span><span style={{ color:'rgba(255,255,255,0.25)' }}>{s.count}</span>
                    </div>
                    <div style={{ height:3,background:'rgba(255,255,255,0.06)',borderRadius:2,overflow:'hidden' }}>
                      <div style={{
                        height:'100%',
                        width: attackAnimated ? `${s.pct}%` : '0%',
                        background:'#2196f3',
                        borderRadius:2,
                        transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${i * 140}ms`,
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Alerts */}
            <div style={{ padding:'5px 12px 8px' }}>
              <p style={{ fontSize:9,color:'rgba(255,255,255,0.2)',letterSpacing:'1.5px',marginBottom:4,fontFamily:'monospace' }}>RECENT ALERT</p>
              {recentAlertsList.map((a,i)=>(
                <div key={i} style={{ fontSize:9,marginBottom:2,lineHeight:1.4,display:'flex',gap:8,fontFamily:'monospace' }}>
                  <span style={{ color:'rgba(255,255,255,0.2)',flexShrink:0 }}>{a.time}</span>
                  <span style={{ color:a.sev==='HIGH'?'#ff4444':a.sev==='MEDIUM'?'#ff8800':'#ffcc00',flexShrink:0,fontWeight:700 }}>[{a.sev}]</span>
                  <span style={{ color:'rgba(255,255,255,0.55)' }}>{a.msg}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — What You'll Experience */}
          <div className="soc-experience-panel" style={{ flex: 1, paddingTop: 8 }}>
            <h2 style={{ fontSize:'clamp(18px,2.2vw,26px)',fontWeight:900,color:'#fff',marginBottom:12,lineHeight:1.2 }}>
              What You'll Experience
            </h2>
            {whatYouExperience.map((e,i)=>(
              <div key={i} style={{ display:'flex',gap:10,marginBottom:11 }}>
                {e.iconPath && (
                  <div className="icon-wrap icon-sm" style={{ flexShrink:0, background:'transparent', border:'none' }}>
                    <img src={e.iconPath} alt={e.title} style={{ width:'100%',height:'100%',objectFit:'contain' }} />
                  </div>
                )}
                <div>
                  <p style={{ fontSize:15,fontWeight:700,color:'var(--orange)',marginBottom:4 }}>{e.title}</p>
                  <p style={{ fontSize:13,color:'rgba(255,255,255,0.6)',lineHeight:1.6 }}>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Lock icon — absolutely centered at 50%, same row as RECENT ALERT */}
          <div className="soc-lock-icon" style={{
            position: 'absolute',
            bottom: 18,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
          }}>
            <div style={{
              width: 70, height: 70, borderRadius: '50%',
              border: '2px solid rgba(255,102,0,0.5)',
              background: 'rgba(255,102,0,0.08)',
              boxShadow: '0 0 30px rgba(255,102,0,0.25), 0 0 60px rgba(255,102,0,0.1)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <Lock size={28} style={{ color:'var(--orange)' }} strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Real Threats | Real Tools | Real Decisions */}
        <div className="soc-real-cards-grid" style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20,marginTop:14,paddingBottom:20 }}>
          {[
            { Icon:Shield,    title:'Real Threats.',   desc:'Work on live attacks happening now.' },
            { Icon:Settings2, title:'Real Tools.',     desc:'Use industry-leading security platforms and technologies.' },
            { Icon:Users,     title:'Real Decisions.', desc:'Make the same decisions SOC analysts make every day.' },
          ].map(({Icon,title,desc})=>(
            <div key={title} style={{ background:'rgba(255,102,0,0.06)',border:'1px solid rgba(255,102,0,0.15)',borderRadius:10,padding:'14px 18px',display:'flex',gap:12,alignItems:'flex-start' }}>
              <div className="icon-wrap icon-sm" style={{ flexShrink:0 }}><Icon size={18} strokeWidth={1.8} /></div>
              <div>
                <p style={{ fontSize:15,fontWeight:800,color:'#fff',marginBottom:4 }}>{title}</p>
                <p style={{ fontSize:13,color:'rgba(255,255,255,0.55)',lineHeight:1.6 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT MAKES DIFFERENT ── */}
      <section className="soc-section-diff" style={{ background: '#0f0f18', padding: '52px 40px' }}>
        <div className="soc-diff-layout" style={{ display:'flex',gap:32,alignItems:'flex-start' }}>

          {/* Left — comparison table */}
          <div className="soc-diff-left" style={{ flex:'0 0 56%' }}>
            <h2 style={{ fontSize:'clamp(28px,3.4vw,46px)',fontWeight:900,color:'#fff',marginBottom:28 }}>
              What Makes GlobalSOC <span style={{ color:'var(--orange)' }}>Different?</span>
            </h2>
            <div style={{ borderRadius:12,overflow:'hidden',border:'1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr' }}>
                <div 
                  onClick={() => setActiveDiffTab('trad')}
                  style={{ 
                    background: activeDiffTab === 'trad' ? 'var(--orange)' : 'rgba(255,255,255,0.04)',
                    color: activeDiffTab === 'trad' ? '#fff' : 'rgba(255,255,255,0.4)',
                    padding:'10px 20px',
                    borderRight:'1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (activeDiffTab !== 'trad') e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    if (activeDiffTab !== 'trad') e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                >
                  <p style={{ fontSize:11,fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',margin:0 }}>TRADITIONAL TRAINING</p>
                </div>
                <div 
                  onClick={() => setActiveDiffTab('gs')}
                  style={{ 
                    background: activeDiffTab === 'gs' ? 'var(--orange)' : 'rgba(255,255,255,0.04)',
                    color: activeDiffTab === 'gs' ? '#fff' : 'rgba(255,255,255,0.4)',
                    padding:'10px 20px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (activeDiffTab !== 'gs') e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    if (activeDiffTab !== 'gs') e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                >
                  <p style={{ fontSize:11,fontWeight:700,letterSpacing:'1.5px',textTransform:'uppercase',margin:0 }}>GLOBALSOC</p>
                </div>
              </div>
              <div ref={diffRef}>
              {[
                ['Simulated attacks',      'Real-world scenarios'],
                ['Sample datasets',        'Operational security data'],
                ['Theory-first',           'Experience-first'],
                ['Certification focused',  'Job-readiness focused'],
                ['Learning about SOC',     'Working inside SOC workflows'],
              ].map(([trad,gs],i)=>{
                const isTradActive = activeDiffTab === 'trad';
                const isGsActive = activeDiffTab === 'gs';
                return (
                  <div key={i} style={{
                    display:'grid', gridTemplateColumns:'1fr 1fr', borderTop:'1px solid rgba(255,255,255,0.05)',
                    opacity: diffVisible ? 1 : 0,
                    transform: diffVisible ? 'translateX(0)' : 'translateX(-24px)',
                    transition: `opacity 0.6s ease ${i * 140}ms, transform 0.6s ease ${i * 140}ms`,
                  }}>
                    <div style={{ 
                      padding:'12px 20px',
                      display:'flex',
                      alignItems:'center',
                      gap:10,
                      borderRight:'1px solid rgba(255,255,255,0.05)',
                      background: isTradActive ? 'rgba(255,255,255,0.02)' : 'transparent',
                      transition: 'all 0.3s ease',
                    }}>
                      <XCircle size={16} style={{ 
                        color: isTradActive ? '#ff4444' : 'rgba(255,255,255,0.15)', 
                        flexShrink:0,
                        transition: 'all 0.3s ease',
                      }} />
                      <span style={{ 
                        fontSize:13,
                        color: isTradActive ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.3)',
                        fontWeight: isTradActive ? 600 : 400,
                        transition: 'all 0.3s ease',
                      }}>{trad}</span>
                    </div>
                    <div style={{ 
                      padding:'12px 20px',
                      display:'flex',
                      alignItems:'center',
                      gap:10,
                      background: isGsActive ? 'rgba(255,102,0,0.02)' : 'transparent',
                      transition: 'all 0.3s ease',
                    }}>
                      <CheckCircle size={16} style={{
                        color: isGsActive ? 'var(--orange)' : 'rgba(255,255,255,0.15)', 
                        flexShrink:0,
                        transform: diffVisible ? 'scale(1)' : 'scale(0)',
                        transition: `transform 0.4s cubic-bezier(0.34,1.56,0.64,1) ${i * 140 + 200}ms, color 0.3s ease`,
                      }} />
                      <span style={{ 
                        fontSize:13,
                        color: isGsActive ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.3)',
                        fontWeight: isGsActive ? 600 : 400,
                        transition: 'all 0.3s ease',
                      }}>{gs}</span>
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          </div>

          {/* Right — Certification quote */}
          <div style={{ flex:1, position:'relative', overflow:'hidden', border:'1px solid rgba(255,102,0,0.2)', borderRadius:16, padding:'36px 32px', display:'flex', flexDirection:'column', justifyContent:'center', minHeight:340 }}>

            {/* Blurred bg image */}
            <div style={{
              position:'absolute', inset:0,
              backgroundImage:"url('/assets/Images/soc-dashboard.png')",
              backgroundSize:'cover', backgroundPosition:'center',
              filter:'blur(4px) brightness(0.12)',
              transform:'scale(1.06)',
            }} />

            {/* Orange gradient overlay */}
            <div style={{
              position:'absolute', inset:0,
              background:'linear-gradient(135deg, rgba(255,102,0,0.12) 0%, rgba(0,0,0,0.55) 100%)',
            }} />

            {/* Content */}
            <div style={{ position:'relative', zIndex:2 }}>
              <div style={{ display:'flex', alignItems:'center', gap:20, marginBottom:20 }}>
                <div style={{ width:200,height:200,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center' }}>
                  <img src="/assets/Images/cert-experience-icon.png" alt="Certification" style={{ width:'100%',height:'100%',objectFit:'contain' }} />
                </div>
                <div>
                  <p style={{ fontSize:'clamp(20px,2.2vw,28px)',fontWeight:900,color:'#fff',lineHeight:1.2,marginBottom:10 }}>
                    Certification Proves Knowledge.
                  </p>
                  <p style={{ fontSize:'clamp(20px,2.2vw,28px)',fontWeight:900,color:'var(--orange)',lineHeight:1.2 }}>
                    Experience Proves Capability.
                  </p>
                </div>
              </div>
              <p style={{ fontSize:14,color:'rgba(255,255,255,0.6)',lineHeight:1.65 }}>
                We don't just prepare you for exams.<br />We prepare you for the real world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MODULES ── */}
      <section className="soc-section-modules" style={{ background: 'linear-gradient(180deg, #060812 0%, #090b12 100%)', padding: '48px 40px 36px', borderTop: '2px solid rgba(255,102,0,0.35)' }}>
        {/* Header — same badge/heading style as Experience section */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '4px 14px', marginBottom: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--orange)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>The Complete Learning Journey</span>
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 46px)', fontWeight: 900, color: '#fff', lineHeight: 1.1, marginBottom: 10 }}>
            6 Modules. <span className="text-orange">Progressive Mastery.</span>
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', maxWidth: 560, margin: '0 auto', lineHeight: 1.65 }}>
            From SOC fundamentals to advanced digital forensics — built on industry frameworks and real-world scenarios.
          </p>
        </div>

        {/* Module Cards — 3×2 grid */}
        <div className="soc-module-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
          {modules.map((mod, i) => {
            const accentGradients = [
              'linear-gradient(135deg, #c62828 0%, #450000 100%)',
              'linear-gradient(135deg, #1565c0 0%, #0a1f4e 100%)',
              'linear-gradient(135deg, #d84315 0%, #3e1500 100%)',
              'linear-gradient(135deg, #6a1b9a 0%, #200030 100%)',
              'linear-gradient(135deg, #00695c 0%, #001f1a 100%)',
              'linear-gradient(135deg, #c77800 0%, #3e2200 100%)',
            ];
            return (
              <div
                key={mod.num}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  position: 'relative', overflow: 'hidden',
                  background: hoveredCard === i ? '#0e1422' : '#0b0f1a',
                  border: `1px solid ${hoveredCard === i ? 'rgba(255,102,0,0.65)' : 'rgba(255,102,0,0.2)'}`,
                  borderRadius: 12,
                  transform: hoveredCard === i ? 'translateY(-8px) scale(1.01)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredCard === i ? '0 24px 60px rgba(255,102,0,0.22), 0 0 0 1px rgba(255,102,0,0.15)' : 'none',
                  transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.3s ease, background 0.3s ease',
                  cursor: 'pointer',
                }}
              >
                {/* Scan line on hover */}
                {hoveredCard === i && (
                  <div style={{
                    position: 'absolute', left: 0, right: 0, height: 2, zIndex: 10,
                    background: 'linear-gradient(90deg, transparent 0%, rgba(255,102,0,0.8) 50%, transparent 100%)',
                    animation: 'modScanLine 1.1s ease forwards',
                    pointerEvents: 'none',
                  }} />
                )}
                {/* Right side — real image, custom SVG visual, or gradient fallback */}
                {mod.img ? (
                  <>
                    <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', backgroundImage: `url(${mod.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', background: 'rgba(0,0,0,0.45)' }} />
                  </>
                ) : mod.num === '02' ? (
                  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'rgba(0,10,28,0.6)' }}>
                    {/* Network topology panel */}
                    <div style={{ flex: '0 0 56%', borderBottom: '1px solid rgba(0,100,200,0.3)', overflow: 'hidden' }}>
                      <div style={{ padding: '3px 8px 2px', fontSize: 6, color: 'rgba(0,180,255,0.65)', letterSpacing: '1px', fontFamily: 'monospace', borderBottom: '1px solid rgba(0,100,200,0.2)' }}>NETWORK TOPOLOGY</div>
                      <svg width="100%" viewBox="0 0 160 72" fill="none" style={{ display: 'block' }}>
                        <line x1="80" y1="36" x2="34" y2="17" stroke="rgba(0,180,255,0.35)" strokeWidth="1"/>
                        <line x1="80" y1="36" x2="126" y2="17" stroke="rgba(0,180,255,0.35)" strokeWidth="1"/>
                        <line x1="80" y1="36" x2="24" y2="52" stroke="rgba(0,180,255,0.35)" strokeWidth="1"/>
                        <line x1="80" y1="36" x2="136" y2="52" stroke="rgba(0,180,255,0.35)" strokeWidth="1"/>
                        <line x1="80" y1="36" x2="58" y2="62" stroke="rgba(0,180,255,0.35)" strokeWidth="1"/>
                        <line x1="80" y1="36" x2="102" y2="62" stroke="rgba(0,180,255,0.35)" strokeWidth="1"/>
                        <line x1="34" y1="17" x2="126" y2="17" stroke="rgba(0,180,255,0.14)" strokeWidth="0.7"/>
                        <line x1="24" y1="52" x2="58" y2="62" stroke="rgba(0,180,255,0.14)" strokeWidth="0.7"/>
                        <line x1="136" y1="52" x2="102" y2="62" stroke="rgba(0,180,255,0.14)" strokeWidth="0.7"/>
                        <line x1="14" y1="27" x2="34" y2="17" stroke="rgba(0,180,255,0.18)" strokeWidth="0.5"/>
                        <line x1="148" y1="29" x2="126" y2="17" stroke="rgba(0,180,255,0.18)" strokeWidth="0.5"/>
                        <circle cx="80" cy="36" r="8" fill="rgba(0,90,230,0.55)" stroke="rgba(0,180,255,0.95)" strokeWidth="1.2"/>
                        <circle cx="80" cy="36" r="13" stroke="rgba(0,180,255,0.18)" strokeWidth="1" fill="none"/>
                        <circle cx="34" cy="17" r="5" fill="rgba(0,55,180,0.6)" stroke="rgba(0,180,255,0.75)" strokeWidth="1"/>
                        <circle cx="126" cy="17" r="5" fill="rgba(0,55,180,0.6)" stroke="rgba(0,180,255,0.75)" strokeWidth="1"/>
                        <circle cx="24" cy="52" r="4" fill="rgba(0,55,180,0.5)" stroke="rgba(0,180,255,0.6)" strokeWidth="1"/>
                        <circle cx="136" cy="52" r="4" fill="rgba(0,55,180,0.5)" stroke="rgba(0,180,255,0.6)" strokeWidth="1"/>
                        <circle cx="58" cy="62" r="3.5" fill="rgba(0,55,180,0.5)" stroke="rgba(0,180,255,0.55)" strokeWidth="1"/>
                        <circle cx="102" cy="62" r="3.5" fill="rgba(0,55,180,0.5)" stroke="rgba(0,180,255,0.55)" strokeWidth="1"/>
                        <circle cx="14" cy="27" r="2.5" fill="none" stroke="rgba(0,180,255,0.32)" strokeWidth="0.7"/>
                        <circle cx="148" cy="29" r="2.5" fill="none" stroke="rgba(0,180,255,0.32)" strokeWidth="0.7"/>
                      </svg>
                    </div>
                    {/* Freq bar chart panel */}
                    <div style={{ flex: 1, overflow: 'hidden', background: 'rgba(10,4,2,0.5)' }}>
                      <div style={{ padding: '3px 8px 2px', fontSize: 6, color: 'rgba(255,120,0,0.65)', letterSpacing: '1px', fontFamily: 'monospace', borderBottom: '1px solid rgba(255,60,0,0.2)' }}>WAVE FREQ MEASURE</div>
                      <svg width="100%" viewBox="0 0 160 44" style={{ display: 'block' }}>
                        {/* Y-axis labels */}
                        <text x="1" y="9"  fontSize="4.5" fill="rgba(255,255,255,0.28)" fontFamily="monospace">40</text>
                        <text x="1" y="21" fontSize="4.5" fill="rgba(255,255,255,0.28)" fontFamily="monospace">20</text>
                        <text x="1" y="33" fontSize="4.5" fill="rgba(255,255,255,0.28)" fontFamily="monospace">10</text>
                        {/* Subtle grid lines */}
                        <line x1="12" y1="8"  x2="158" y2="8"  stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
                        <line x1="12" y1="20" x2="158" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
                        <line x1="12" y1="32" x2="158" y2="32" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5"/>
                        {/* Bars — 36 bars, 3px wide, 1px gap, starting x=12 */}
                        {[14,24,9,28,18,32,13,35,22,30,12,27,20,37,23,15,31,9,26,20,30,12,24,33,20,15,26,36,22,11,16,28,22,32,19,11].map((h, idx) => (
                          <rect key={idx} x={12 + idx * 4} y={40 - h} width="3" height={h} fill="rgba(210,35,18,0.88)" rx="0.4"/>
                        ))}
                        {/* X-axis base line */}
                        <line x1="12" y1="40" x2="156" y2="40" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5"/>
                      </svg>
                    </div>
                  </div>
                ) : mod.num === '03' ? (
                  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'rgba(8,2,2,0.78)', fontSize: 7, fontFamily: 'monospace' }}>
                    <div style={{ background: 'rgba(175,10,10,0.88)', padding: '5px 8px', display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ff3333', boxShadow: '0 0 6px #ff3333' }} />
                      <span style={{ fontSize: 7, fontWeight: 700, color: '#fff', letterSpacing: '1px' }}>ALERT DETECTED</span>
                    </div>
                    <div style={{ padding: '7px 8px', flex: 1, overflow: 'hidden' }}>
                      <div style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 2 }}>Suspicious Behavior</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 5 }}>Process Injection</div>
                      <div style={{ marginBottom: 7 }}>Severity: <span style={{ color: '#ff3333', fontWeight: 700 }}>High</span></div>
                      <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 6 }} />
                      {[['Process:','rundll32.exe'],['PID:','4534'],['User:','jsmith'],['MITRE:','ATT&CK T055'],['Status:','Investigating...']].map(([k,v]) => (
                        <div key={k} style={{ display: 'flex', gap: 4, marginBottom: 3 }}>
                          <span style={{ color: 'rgba(255,255,255,0.32)', minWidth: 38 }}>{k}</span>
                          <span style={{ color: 'rgba(255,255,255,0.72)' }}>{v}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', padding: '4px 10px 8px', gap: 8 }}>
                      <div style={{ position: 'relative', width: 38, height: 38 }}>
                        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(255,102,0,0.45)', boxShadow: '0 0 14px rgba(255,102,0,0.2)' }} />
                        <div style={{ position: 'absolute', inset: '8px', borderRadius: '50%', border: '1px solid rgba(255,102,0,0.65)' }} />
                        <div style={{ position: 'absolute', inset: '15px', borderRadius: '50%', background: 'rgba(255,102,0,0.3)', border: '1px solid rgba(255,102,0,0.9)' }} />
                      </div>
                      <div style={{ width: 26, height: 26, borderRadius: 6, background: 'rgba(255,102,0,0.12)', border: '1px solid rgba(255,102,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Shield size={13} style={{ color: 'var(--orange)' }} strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                ) : mod.num === '04' ? (
                  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'rgba(0,4,14,0.85)', fontSize: 7, fontFamily: 'monospace', color: 'rgba(255,255,255,0.5)' }}>
                    <div style={{ flex: '0 0 53%', borderBottom: '1px solid rgba(255,255,255,0.07)', padding: '7px 8px 5px', overflow: 'hidden' }}>
                      <div style={{ color: '#ff9900', marginBottom: 3 }}>📁 Case-2026-05-08</div>
                      <div style={{ marginLeft: 8, color: '#ffaa55', marginBottom: 3 }}>📁 Evidence</div>
                      {['📄 Disk Image (E01)','📄 System.evtx','📄 Security.evtx','📄 Application.evtx','🗜 USB_Artifact.zip','💾 Memory.dmp'].map(f => (
                        <div key={f} style={{ marginLeft: 16, marginBottom: 2, fontSize: 6.5 }}>{f}</div>
                      ))}
                    </div>
                    <div style={{ flex: 1, padding: '6px 8px', overflow: 'hidden' }}>
                      <div style={{ color: '#ff9900', marginBottom: 3, letterSpacing: '0.5px' }}>Timeline</div>
                      <div style={{ color: 'rgba(255,255,255,0.28)', marginBottom: 5, fontSize: 6 }}>2026-05-08</div>
                      {[{t:'10:24:15',w:80,c:'#ff6600'},{t:'10:25:31',w:52,c:'#ff4400'},{t:'10:26:42',w:35,c:'#1a6bff'},{t:'10:27:10',w:62,c:'#cc2200'}].map(({t,w,c}) => (
                        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 5 }}>
                          <span style={{ color: 'rgba(255,255,255,0.38)', minWidth: 34, fontSize: 6 }}>{t}</span>
                          <div style={{ height: 6, width: w, background: c, borderRadius: 2, opacity: 0.85 }} />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : mod.num === '05' ? (
                  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,5,18,0.55)' }}>
                    <svg viewBox="12 12 136 136" width="92%" style={{ maxHeight: '88%' }}>
                      <path d="M 30 51 A 58 58 0 0 1 80 22 L 80 56 A 24 24 0 0 0 59 68 Z" fill="#1a2b5e"/>
                      <path d="M 80 22 A 58 58 0 0 1 130 51 L 101 68 A 24 24 0 0 0 80 56 Z" fill="#0d3a7a"/>
                      <path d="M 130 51 A 58 58 0 0 1 130 109 L 101 92 A 24 24 0 0 0 101 68 Z" fill="#b85200"/>
                      <path d="M 130 109 A 58 58 0 0 1 80 138 L 80 104 A 24 24 0 0 0 101 92 Z" fill="#194040"/>
                      <path d="M 80 138 A 58 58 0 0 1 30 109 L 59 92 A 24 24 0 0 0 80 104 Z" fill="#0a4a2e"/>
                      <path d="M 30 109 A 58 58 0 0 1 30 51 L 59 68 A 24 24 0 0 0 59 92 Z" fill="#ae5f00"/>
                      <line x1="80" y1="80" x2="30"  y2="51"  stroke="rgba(0,5,20,0.95)" strokeWidth="2"/>
                      <line x1="80" y1="80" x2="80"  y2="22"  stroke="rgba(0,5,20,0.95)" strokeWidth="2"/>
                      <line x1="80" y1="80" x2="130" y2="51"  stroke="rgba(0,5,20,0.95)" strokeWidth="2"/>
                      <line x1="80" y1="80" x2="130" y2="109" stroke="rgba(0,5,20,0.95)" strokeWidth="2"/>
                      <line x1="80" y1="80" x2="80"  y2="138" stroke="rgba(0,5,20,0.95)" strokeWidth="2"/>
                      <line x1="80" y1="80" x2="30"  y2="109" stroke="rgba(0,5,20,0.95)" strokeWidth="2"/>
                      <circle cx="80" cy="80" r="58" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="0.5"/>
                      <circle cx="80" cy="80" r="24" fill="#060e20"/>
                      <circle cx="80" cy="80" r="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
                      <text x="80" y="78" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="white" fontFamily="sans-serif">NIST</text>
                      <text x="80" y="87" textAnchor="middle" fontSize="5" fill="rgba(255,255,255,0.6)" fontFamily="sans-serif">SP 800-61</text>
                      <text x="60"  y="46"  textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">1</text>
                      <text x="101" y="46"  textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">2</text>
                      <text x="122" y="82"  textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">3</text>
                      <text x="101" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">4</text>
                      <text x="60"  y="118" textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">5</text>
                      <text x="38"  y="82"  textAnchor="middle" fontSize="10" fontWeight="700" fill="white" fontFamily="sans-serif">6</text>
                      <text x="60"  y="55"  textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Preparation</text>
                      <text x="101" y="55"  textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Identification</text>
                      <text x="122" y="90"  textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Conta-</text>
                      <text x="122" y="96"  textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">inment</text>
                      <text x="101" y="127" textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Eradication</text>
                      <text x="60"  y="127" textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Recovery</text>
                      <text x="38"  y="90"  textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Lessons</text>
                      <text x="38"  y="96"  textAnchor="middle" fontSize="5.5" fill="rgba(255,255,255,0.8)" fontFamily="sans-serif">Learned</text>
                    </svg>
                  </div>
                ) : mod.num === '06' ? (
                  <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '48%', overflow: 'hidden', background: 'rgba(2,8,22,0.72)' }}>
                    {/* Subtle digital grid */}
                    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12 }} viewBox="0 0 100 200" preserveAspectRatio="none">
                      <line x1="20" y1="0" x2="20" y2="200" stroke="#4488ff" strokeWidth="0.8"/>
                      <line x1="50" y1="0" x2="50" y2="200" stroke="#4488ff" strokeWidth="0.8"/>
                      <line x1="80" y1="0" x2="80" y2="200" stroke="#4488ff" strokeWidth="0.8"/>
                      <line x1="0" y1="50" x2="100" y2="50" stroke="#4488ff" strokeWidth="0.8"/>
                      <line x1="0" y1="100" x2="100" y2="100" stroke="#4488ff" strokeWidth="0.8"/>
                      <line x1="0" y1="150" x2="100" y2="150" stroke="#4488ff" strokeWidth="0.8"/>
                    </svg>
                    {/* Trophy with gold glow */}
                    <div style={{ position: 'absolute', top: '12%', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ width: 68, height: 68, borderRadius: '50%', background: 'rgba(255,185,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 28px rgba(255,185,0,0.45), 0 0 55px rgba(255,185,0,0.2), 0 0 90px rgba(255,185,0,0.08)' }}>
                        <Trophy size={40} style={{ color: '#ffc200' }} strokeWidth={1.5} />
                      </div>
                    </div>
                    {/* Hooded figure silhouette */}
                    <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}>
                      <svg viewBox="0 0 80 130" width="70" height="115">
                        <path d="M 8 52 Q 16 35 40 30 Q 64 35 72 52 L 76 128 Q 40 136 4 128 Z" fill="#0d1830"/>
                        <ellipse cx="40" cy="24" rx="12" ry="15" fill="#142040"/>
                        <path d="M 8 50 Q 22 20 40 15 Q 58 20 72 50 Q 58 25 40 27 Q 22 25 8 50 Z" fill="#09112a"/>
                        <ellipse cx="40" cy="27" rx="8" ry="11" fill="#060d1e"/>
                        <path d="M 8 52 Q 4 58 1 80 Q 8 76 15 70 L 20 56 Z" fill="#0d1830"/>
                        <path d="M 72 52 Q 76 58 79 80 Q 72 76 65 70 L 60 56 Z" fill="#0d1830"/>
                        <path d="M 20 120 Q 22 110 28 105 Q 34 100 40 100 Q 46 100 52 105 Q 58 110 60 120 Z" fill="#0a1428"/>
                      </svg>
                    </div>
                    {/* Blue glow at bottom */}
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 50, background: 'linear-gradient(to top, rgba(0,40,130,0.35), transparent)' }} />
                  </div>
                ) : (
                  <>
                    <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '45%', background: accentGradients[i], opacity: 0.28 }} />
                  </>
                )}
                {/* Fade from card background into the right visual */}
                <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '52%', background: 'linear-gradient(to right, #0b0f1a 12%, rgba(11,15,26,0.0) 100%)' }} />
                {/* Content */}
                <div style={{ position: 'relative', zIndex: 2, padding: '18px 18px 0' }}>
                  <span style={{ fontSize: 9, fontWeight: 800, color: 'var(--orange)', letterSpacing: '2.5px', textTransform: 'uppercase' }}>MODULE {mod.num}</span>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 8, marginBottom: 9 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <img src={mod.iconPath} alt={mod.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <h3 style={{ fontSize: 'clamp(14px, 1.4vw, 17px)', fontWeight: 800, color: '#fff', lineHeight: 1.3, margin: 0 }}>{mod.title}</h3>
                  </div>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 1.55, marginBottom: 10 }}>{mod.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 0 }}>
                    {mod.bullets.map(b => (
                      <div key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                        <CheckCircle size={11} style={{ color: 'var(--orange)', flexShrink: 0, marginTop: 2 }} />
                        <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', lineHeight: 1.45 }}>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Footer */}
                <div style={{ position: 'relative', zIndex: 2, borderTop: '1px solid rgba(255,255,255,0.08)', margin: '12px 18px 0', paddingTop: 10, paddingBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.5px' }}>⏱ 6 HOURS</span>
                    <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 14 }}>|</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.5)', letterSpacing: '1px' }}>{mod.week.toUpperCase()}</span>
                  </div>
                  {mod.num === '06' && (
                    <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--orange)', letterSpacing: '1.5px', marginTop: 3, textTransform: 'uppercase' }}>CAPSTONE WEEK</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Bar */}
        <div className="soc-bottom-bar-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr 1fr', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
          {/* Built for Real-World Impact */}
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '18px 20px', borderRight: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ width: 38, height: 38, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/assets/Images/real-world-impact-icon.png" alt="Real World Impact" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Built for Real-World Impact</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>Every module is led by SOC and DFIR professionals with years of field experience.</p>
            </div>
          </div>
          {/* Frameworks You Will Master */}
          <div style={{ padding: '18px 24px', borderRight: '1px solid rgba(255,255,255,0.07)', textAlign: 'center' }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 12 }}>Frameworks You Will Master</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {industries.map(ind => (
                <div key={`${ind.label}-${ind.sub}`} style={{ padding: '5px 10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, textAlign: 'center' }}>
                  <p style={{ fontSize: 10, fontWeight: 800, color: '#fff', marginBottom: 1 }}>{ind.label}</p>
                  <p style={{ fontSize: 7, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.3px', textTransform: 'uppercase' }}>{ind.sub}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Live Weekend Sessions */}
          <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '18px 20px' }}>
            <div style={{ width: 38, height: 38, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/assets/Images/live-sessions-icon.png" alt="Live Sessions" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Live Weekend Sessions</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>Learn in a real SOC with real analysts. Next cohort details shared after registration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <section className="soc-section-pad" style={{ background: 'var(--bg-card)', padding: '88px 0' }} id="register">
        <div className="container-xl">
          <RevealSection>
            <div className="row g-5 align-items-center justify-content-center">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Register Your Interest</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 46px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
                  Start Your SOC &amp; DFIR <span style={{ color: 'var(--orange)' }}>Career Today.</span>
                </h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 28 }}>
                  Seats are limited. Submit your interest and our team will reach out with cohort dates and full program details.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { Icon: Shield,    text: 'Live SOC Training Environment' },
                    { Icon: Activity,  text: 'Real Threats & Incidents' },
                    { Icon: Award,     text: 'Industry Recognised Certifications' },
                    { Icon: Briefcase, text: 'Job-Ready Skills & Career Support' },
                  ].map(({ Icon, text }) => (
                    <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="icon-wrap icon-sm" style={{ flexShrink: 0 }}><Icon size={15} strokeWidth={1.8} /></div>
                      <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '36px 32px' }}>
                  <form onSubmit={e => { e.preventDefault(); window.open('https://wa.me/14049899733', '_blank'); }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div>
                          <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>First Name</label>
                          <input type="text" placeholder="John" required style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 14, outline: 'none' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Last Name</label>
                          <input type="text" placeholder="Smith" required style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 14, outline: 'none' }} />
                        </div>
                      </div>
                      <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Email Address</label>
                        <input type="email" placeholder="john@example.com" required style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 14, outline: 'none' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Phone Number</label>
                        <input type="tel" placeholder="+61 4XX XXX XXX" style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 14, outline: 'none' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Message (Optional)</label>
                        <textarea placeholder="Tell us about your background or any questions..." rows={3} style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '12px 14px', color: '#fff', fontSize: 14, outline: 'none', resize: 'none' }} />
                      </div>
                      <button type="submit" className="btn-orange" style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '14px 24px', border: 'none', cursor: 'pointer' }}>
                        Submit Interest <ArrowRight size={16} />
                      </button>
                      <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', textAlign: 'center', lineHeight: 1.5 }}>
                        Or chat directly on <a href="https://wa.me/14049899733" target="_blank" rel="noreferrer" style={{ color: 'var(--orange)' }}>WhatsApp</a>
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      <style>{`
        @keyframes modScanLine {
          0%   { top: -2px; opacity: 1; }
          100% { top: 102%; opacity: 0; }
        }

        @keyframes socHeroLineIn {
          from {
            opacity: 0;
            transform: translateY(36px);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
        }
        .soc-hero-line {
          display: inline-block;
          opacity: 0;
          animation: socHeroLineIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        /* SOC+DFIR Responsive */

        /* ── Tablet (≤ 1023px) ── */
        @media (max-width: 1023px) {
          .soc-hero-inner { flex-direction: column !important; min-height: auto !important; }
          .soc-hero-left  { flex: none !important; width: 100% !important; padding: 50px 32px 40px 40px !important; }
          .soc-hero-right { flex: none !important; width: 100% !important; height: 300px !important; }

          .soc-benefits-bar  { grid-template-columns: repeat(3, 1fr) !important; padding: 0 24px !important; }
          .soc-benefits-grid { grid-template-columns: repeat(2, 1fr) !important; }

          .soc-section-experience { padding: 20px 28px 0 !important; }
          .soc-real-exp-layout    { flex-direction: column !important; gap: 18px !important; }
          .soc-dashboard-panel    { flex: none !important; width: 100% !important; }
          .soc-experience-panel   { padding-top: 0 !important; }
          .soc-lock-icon          { display: none !important; }
          .soc-real-cards-grid    { grid-template-columns: repeat(3, 1fr) !important; }

          .soc-section-diff { padding: 40px 28px !important; }
          .soc-diff-layout  { flex-direction: column !important; gap: 24px !important; }
          .soc-diff-left    { flex: none !important; width: 100% !important; }

          .soc-section-modules { padding: 40px 28px 28px !important; }
          .soc-module-grid     { grid-template-columns: repeat(2, 1fr) !important; }
          .soc-bottom-bar-grid { grid-template-columns: 1fr !important; }

          .soc-section-pad { padding: 60px 0 !important; }
        }

        /* ── Mobile (≤ 767px) ── */
        @media (max-width: 767px) {
          .soc-hero-inner { flex-direction: column !important; }
          .soc-hero-left  { flex: none !important; width: 100% !important; padding: 44px 18px 32px 18px !important; }
          .soc-hero-right { flex: none !important; width: 100% !important; height: 220px !important; }
          .soc-hero-tags  { flex-wrap: wrap !important; gap: 10px !important; }
          .soc-hero-tags > div { border-right: none !important; padding-right: 0 !important; }

          .soc-benefits-bar  { grid-template-columns: repeat(2, 1fr) !important; padding: 0 14px !important; }
          .soc-benefits-grid { grid-template-columns: 1fr !important; }

          .soc-section-experience { padding: 16px 14px 0 !important; }
          .soc-real-exp-layout    { flex-direction: column !important; gap: 14px !important; }
          .soc-dashboard-panel    { flex: none !important; width: 100% !important; }
          .soc-map-incidents      { grid-template-columns: 1fr !important; }
          .soc-threat-row         { grid-template-columns: 1fr 1fr !important; }
          .soc-experience-panel   { padding-top: 4px !important; }
          .soc-lock-icon          { display: none !important; }
          .soc-real-cards-grid    { grid-template-columns: 1fr !important; }

          .soc-section-diff { padding: 32px 14px !important; }
          .soc-diff-layout  { flex-direction: column !important; gap: 20px !important; }
          .soc-diff-left    { flex: none !important; width: 100% !important; }

          .soc-section-modules { padding: 32px 14px 20px !important; }
          .soc-module-grid     { grid-template-columns: 1fr !important; }
          .soc-bottom-bar-grid { grid-template-columns: 1fr !important; }

          .soc-section-pad { padding: 44px 0 !important; }
          .soc-stats-row   { flex-wrap: wrap !important; gap: 16px !important; }
        }

        /* ── Small mobile (≤ 480px) ── */
        @media (max-width: 480px) {
          .soc-hero-right      { height: 180px !important; }
          .soc-industry-panel  { display: none !important; }
          .soc-benefits-bar    { grid-template-columns: 1fr !important; }
          .soc-threat-row      { grid-template-columns: 1fr !important; }
          .soc-real-cards-grid { grid-template-columns: 1fr !important; }
        }

        /* ── Contact section mobile padding ── */
        @media (max-width: 767px) {
          .soc-section-pad { padding: 48px 0 !important; }
        }
      `}</style>
    </div>
  );
}
