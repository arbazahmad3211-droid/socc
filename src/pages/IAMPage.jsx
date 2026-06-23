import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import {
  Lock, Key, UserX, ArrowUp, Ticket, Fingerprint, ShieldAlert,
  Users, Cloud, Database, Server, Network, Monitor,
  Briefcase, Globe, Award, ArrowRight, CheckCircle, XCircle,
  Home, ChevronRight as Breadcrumb, AlertTriangle, Settings2,
} from 'lucide-react';

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = '0'; el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`;
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; } }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return <div ref={ref}>{children}</div>;
}

const stats = [
  { Icon: AlertTriangle, value: '24,530', label: 'Identity Attacks Daily',  color: '#ff4444', anim: 'anim-shake' },
  { Icon: Key,           value: '16,742', label: 'Credential Breaches',     color: 'var(--orange)', anim: 'anim-pulse' },
  { Icon: ArrowUp,       value: '3,691',  label: 'Privilege Escalations',   color: '#ff8800', anim: 'anim-bounce' },
  { Icon: Briefcase,     value: '12,540', label: 'IAM Jobs Available',      color: '#4CAF50', anim: 'anim-float' },
];

const modules = [
  { num:'01', Icon: Lock,       title:'Foundations of IAM',                            desc:'From IAM fundamentals to Zero Trust and identity security operations.',        bullets:['IAM concepts & architecture','Directory services','Identity lifecycle management','Identity governance basics'] },
  { num:'02', Icon: Key,        title:'Authentication, Authorization & Credential Security', desc:'Authentication methods & authorization frameworks.',                   bullets:['Multi-factor authentication','OAuth2, OIDC, SAML','Credential vaulting','Password policies & hygiene'] },
  { num:'03', Icon: ShieldAlert,title:'Authorization, PAM, MFA & Privileged Security', desc:'PAM, MFA and privileged access security.',                                     bullets:['Privileged Access Management','CyberArk & BeyondTrust','Just-in-time access','Session recording & monitoring'] },
  { num:'04', Icon: Network,    title:'Zero Trust Architecture',                        desc:'Zero Trust principles, platforms & governance.',                               bullets:['Zero Trust framework','Identity-centric security','Micro-segmentation','NIST Zero Trust guidelines'] },
  { num:'05', Icon: AlertTriangle, title:'IAM Threat Landscape & Operations',           desc:'Advanced IAM threats and operational security.',                               bullets:['Identity-based attacks','Credential stuffing defense','Kerberoasting mitigation','UEBA & anomaly detection'] },
  { num:'06', Icon: Award,      title:'Exam Preparation & Practical Application',       desc:'Full-length practice, labs and certification strategy.',                       bullets:['Comprehensive lab scenarios','Certification exam prep','Portfolio project','Career path planning'] },
];

const technologies = [
  { category: 'Identity Platforms',       Icon: Users,    tools: ['Microsoft Active Directory','Azure AD / Entra ID','Okta','LDAP','SAML'] },
  { category: 'Federation & Standards',   Icon: Network,  tools: ['SAML','OAuth2','OIDC','SCIM'] },
  { category: 'Privileged Access Mgmt',   Icon: Key,      tools: ['CyberArk','BeyondTrust','HashiCorp Vault','Delinea'] },
  { category: 'Security Operations',      Icon: Monitor,  tools: ['SIEM','UEBA','MITRE ATT&CK','AWS IAM'] },
  { category: 'Cloud & Directory Services', Icon: Cloud,  tools: ['AWS IAM','Azure AD','GCP IAM','Google Cloud Directory'] },
];

const threats = [
  { Icon: Key,         label: 'CREDENTIAL STUFFING',         desc: 'Automated attacks using breached credentials.', anim: 'anim-shake' },
  { Icon: ArrowUp,     label: 'PRIVILEGE ESCALATION',        desc: 'Attackers gaining higher access than authorised.', anim: 'anim-bounce' },
  { Icon: Ticket,      label: 'GOLDEN TICKET ATTACK',        desc: 'Forging Kerberos tickets for persistent access.', anim: 'anim-pulse' },
  { Icon: Fingerprint, label: 'PASS-THE-HASH / KERBEROASTING', desc: 'Credential hash exploitation techniques.', anim: 'anim-glow' },
  { Icon: ShieldAlert, label: 'MFA BYPASS',                  desc: 'Techniques used to circumvent multi-factor auth.', anim: 'anim-shake' },
  { Icon: UserX,       label: 'INSIDER THREATS',             desc: 'Malicious or negligent insiders abusing access.', anim: 'anim-pulse' },
];

const careers = ['IAM Engineer','Identity Engineer','Identity Governance Analyst','PAM Engineer','Access Management Specialist','Zero Trust Consultant','IAM Architect'];

const audience = [
  { Icon: Server,  label: 'System Administrators',    desc: 'Manage enterprise directories and user access.' },
  { Icon: Lock,    label: 'Cybersecurity Professionals', desc: 'Strengthen your identity security expertise.' },
  { Icon: Briefcase,label:'GRC & Compliance Teams',   desc: 'Govern identity with compliance frameworks.' },
  { Icon: Cloud,   label: 'Cloud & DevOps Engineers', desc: 'Secure identities in cloud-native environments.' },
];

const liveItems = [
  { Icon: Users,     label: 'Real Users' },
  { Icon: Fingerprint,label:'Real Identities' },
  { Icon: Key,       label: 'Real Access Policies' },
  { Icon: Settings2, label: 'Real Governance Workflows' },
  { Icon: AlertTriangle,label:'Real Security Incidents' },
  { Icon: Database,  label: 'Real IAM Lab Environment' },
];

export default function IAMPage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="page-hero">
        <div className="container-xl">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="badge-pill mb-4"><Lock size={13} /> IAM Professional Certification Program</div>
              <nav style={{ marginBottom:16,display:'flex',alignItems:'center',gap:6,fontSize:12,color:'var(--text-muted)' }}>
                <Link to="/" style={{ color:'var(--text-muted)',display:'flex',alignItems:'center',gap:4 }}><Home size={12}/>Home</Link>
                <Breadcrumb size={12}/><span>Courses</span>
                <Breadcrumb size={12}/><span style={{ color:'var(--orange)' }}>IAM Specialist</span>
              </nav>
              <div className="icon-wrap icon-xl mb-4 anim-pulse"><Lock size={34} strokeWidth={1.5}/></div>
              <p style={{ fontSize:12,fontWeight:700,color:'var(--text-muted)',letterSpacing:'2px',textTransform:'uppercase',marginBottom:8 }}>IAM SPECIALIST</p>
              <h1 style={{ fontSize:'clamp(28px,4.5vw,58px)',fontWeight:900,lineHeight:1.05,marginBottom:24,color:'#fff' }}>
                SECURE IDENTITIES.<br />CONTROL ACCESS.<br /><span style={{ color:'var(--orange)' }}>ENABLE TRUST.</span>
              </h1>
              <p style={{ fontSize:15,color:'var(--text-secondary)',lineHeight:1.75,marginBottom:32,maxWidth:500 }}>
                Master Identity & Privacy Management, Zero Trust, Intelligent Access Management, Authentication Security and Identity-Based Threat Intelligence.
              </p>
              <a href="#register" className="btn-orange">REGISTER INTEREST <ArrowRight size={16}/></a>
            </div>

            {/* Stats panel */}
            <div className="col-12 col-lg-6">
              <div style={{ background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:16,padding:28 }}>
                <p style={{ fontSize:11,fontWeight:700,letterSpacing:'2px',color:'var(--orange)',textTransform:'uppercase',marginBottom:16 }}>IDENTITY OPERATIONS CENTRE</p>
                <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:20 }}>
                  {stats.map(s => (
                    <div key={s.label} style={{ background:'rgba(255,255,255,0.03)',borderRadius:8,padding:14 }}>
                      <div style={{ display:'flex',alignItems:'center',gap:6,marginBottom:4 }}>
                        <s.Icon size={12} style={{ color:s.color }} className={s.anim}/>
                        <p style={{ fontSize:10,color:'var(--text-muted)' }}>{s.label}</p>
                      </div>
                      <p style={{ fontSize:22,fontWeight:900,color:s.color }}>{s.value}</p>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop:'1px solid var(--border-card)',paddingTop:16 }}>
                  <p style={{ fontSize:12,fontWeight:700,color:'rgba(255,255,255,0.4)',marginBottom:10,letterSpacing:'1px',textTransform:'uppercase' }}>IDENTITY IS THE NEW SECURITY PERIMETER</p>
                  <div className="d-flex flex-wrap gap-2">
                    {[{Icon:Key,l:'Stolen Credentials'},{Icon:ArrowUp,l:'Privilege Escalation'},{Icon:UserX,l:'Unauthorized Access'},{Icon:ShieldAlert,l:'Insider Threats'}].map(t => (
                      <span key={t.l} className="tech-chip threat-icon-alert">
                        <t.Icon size={11} style={{ color:'var(--orange)' }}/>{t.l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE ENVIRONMENT ── */}
      <section style={{ background:'var(--bg-card)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Real-World Training</div>
                <h2 style={{ fontSize:'clamp(26px,3.5vw,42px)',fontWeight:900,marginBottom:16,color:'#fff' }}>
                  TRAIN INSIDE A<br /><span style={{ color:'var(--orange)' }}>LIVE IAM ENVIRONMENT</span>
                </h2>
                <p style={{ fontSize:16,fontWeight:700,color:'rgba(255,255,255,0.4)',marginBottom:24 }}>NOT A CLASSROOM. NOT A SIMULATION.</p>
                <p style={{ fontSize:15,color:'var(--text-secondary)',lineHeight:1.75 }}>Work with real identity systems, real access policies and real security incidents — just like production IAM engineers do every day.</p>
              </div>
              <div className="col-12 col-lg-7">
                <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12 }}>
                  {liveItems.map(item => (
                    <div key={item.label} style={{ background:'rgba(255,102,0,0.05)',border:'1px solid rgba(255,102,0,0.15)',borderRadius:10,padding:'18px 14px',textAlign:'center' }}>
                      <div className="icon-wrap icon-md mx-auto mb-3 anim-float"><item.Icon size={22} strokeWidth={1.8}/></div>
                      <p style={{ fontSize:12,fontWeight:600,color:'rgba(255,255,255,0.7)',lineHeight:1.3 }}>{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── MODULES ── */}
      <section style={{ background:'var(--bg-primary)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Curriculum Overview</div>
              <h2 style={{ fontSize:'clamp(28px,4vw,48px)',fontWeight:900,marginBottom:16,color:'#fff' }}>
                6 MODULES. <span style={{ color:'var(--orange)' }}>PROGRESSIVE MASTERY.</span>
              </h2>
            </div>
          </RevealSection>
          <div className="row g-4">
            {modules.map((mod, i) => (
              <div key={mod.num} className="col-12 col-md-6 col-xl-4">
                <RevealSection delay={i * 60}>
                  <div className="module-card" style={{ height:'100%' }}>
                    <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:14 }}>
                      <div className="icon-wrap icon-sm hover-glow"><mod.Icon size={16} strokeWidth={1.8}/></div>
                      <span className="module-number">MODULE {mod.num}</span>
                    </div>
                    <h4 style={{ fontSize:15,fontWeight:800,marginBottom:8,lineHeight:1.3,color:'#fff' }}>{mod.title}</h4>
                    <p style={{ fontSize:13,color:'var(--text-secondary)',lineHeight:1.6,marginBottom:12 }}>{mod.desc}</p>
                    <ul style={{ display:'flex',flexDirection:'column',gap:5 }}>
                      {mod.bullets.map(b => (
                        <li key={b} style={{ display:'flex',alignItems:'center',gap:6,fontSize:12.5,color:'rgba(255,255,255,0.5)' }}>
                          <CheckCircle size={11} style={{ color:'var(--orange)',flexShrink:0 }}/>{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <section style={{ background:'var(--bg-card)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Tools & Platforms</div>
              <h2 style={{ fontSize:'clamp(24px,3.5vw,40px)',fontWeight:900,marginBottom:12,color:'#fff' }}>
                TECHNOLOGIES & PLATFORMS <span style={{ color:'var(--orange)' }}>YOU'LL MASTER</span>
              </h2>
            </div>
          </RevealSection>
          <div className="row g-4">
            {technologies.map((tech, i) => (
              <div key={tech.category} className="col-12 col-md-6 col-lg-4">
                <RevealSection delay={i * 70}>
                  <div className="gs-card" style={{ padding:24,height:'100%' }}>
                    <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:16 }}>
                      <div className="icon-wrap icon-sm anim-float"><tech.Icon size={16} strokeWidth={1.8}/></div>
                      <h5 style={{ fontSize:13,fontWeight:700,color:'var(--orange)',letterSpacing:'1px',textTransform:'uppercase' }}>{tech.category}</h5>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {tech.tools.map(tool => <span key={tool} className="tech-chip">{tool}</span>)}
                    </div>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THREATS ── */}
      <section style={{ background:'var(--bg-primary)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Real-World Identity Threats</div>
              <h2 style={{ fontSize:'clamp(26px,4vw,44px)',fontWeight:900,marginBottom:12,lineHeight:1.1,color:'#fff' }}>
                REAL THREATS. REAL ATTACKS. <span style={{ color:'var(--orange)' }}>REAL IMPACT.</span>
              </h2>
            </div>
          </RevealSection>
          <div className="row g-3">
            {threats.map((t, i) => (
              <div key={t.label} className="col-12 col-md-6 col-lg-4">
                <RevealSection delay={i * 60}>
                  <div className="threat-card">
                    <div className={`icon-wrap icon-md ${t.anim}`}><t.Icon size={22} strokeWidth={1.8}/></div>
                    <div>
                      <p style={{ fontSize:13,fontWeight:800,color:'var(--orange)',marginBottom:4 }}>{t.label}</p>
                      <p style={{ fontSize:13,color:'var(--text-secondary)',lineHeight:1.5 }}>{t.desc}</p>
                    </div>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREERS ── */}
      <section style={{ background:'var(--bg-card)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Career Opportunities</div>
                <h2 style={{ fontSize:'clamp(26px,3.5vw,40px)',fontWeight:900,marginBottom:16,color:'#fff' }}>
                  High Growth.<br /><span style={{ color:'var(--orange)' }}>High Impact Future.</span>
                </h2>
                <p style={{ fontSize:15,color:'var(--text-secondary)',lineHeight:1.75,marginBottom:28 }}>IAM professionals are critical to every organisation that needs to secure identities, control access and meet compliance requirements.</p>
                <a href="#register" className="btn-orange">Register Interest <ArrowRight size={15}/></a>
              </div>
              <div className="col-12 col-lg-7">
                <div style={{ display:'flex',flexWrap:'wrap',gap:10 }}>
                  {careers.map(c => (
                    <div key={c} className="career-badge hover-bounce">
                      <Lock size={13} style={{ color:'var(--orange)' }}/>{c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── AUDIENCE ── */}
      <section style={{ background:'var(--bg-primary)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Who Is This Program For?</div>
            </div>
          </RevealSection>
          <div className="row g-4 justify-content-center">
            {audience.map((a, i) => (
              <div key={a.label} className="col-12 col-sm-6 col-lg-3">
                <RevealSection delay={i * 70}>
                  <div className="audience-card">
                    <div className="audience-icon hover-float"><a.Icon size={26} strokeWidth={1.8}/></div>
                    <h5 style={{ fontSize:14,fontWeight:800,color:'#fff',marginBottom:8 }}>{a.label}</h5>
                    <p style={{ fontSize:13,color:'var(--text-secondary)',lineHeight:1.5 }}>{a.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" style={{ padding:'88px 0' }} id="cta-enroll">
        <div className="container-xl">
          <RevealSection>
            <div className="text-center">
              <div className="section-label mb-4">Begin Your IAM Career</div>
              <h2 style={{ fontSize:'clamp(26px,4vw,50px)',fontWeight:900,marginBottom:16,lineHeight:1.1,color:'#fff' }}>
                SECURE IDENTITIES. CONTROL ACCESS.<br /><span style={{ color:'var(--orange)' }}>ENABLE TRUST.</span>
              </h2>
              <p style={{ fontSize:16,color:'var(--text-secondary)',maxWidth:500,margin:'0 auto 36px',lineHeight:1.7 }}>Take control of identity. Build a secure future.</p>
              <div className="d-flex align-items-center justify-content-center flex-wrap gap-3 mb-5">
                {['Live IAM Training','Live Data & Threats','Hands-On Labs','Industry Recognised','Career Transformation'].map(t => (
                  <span key={t} className="tech-chip"><CheckCircle size={12} style={{ color:'var(--orange)' }}/>{t}</span>
                ))}
              </div>
              <a href="#register" className="btn-orange" style={{ fontSize:16,padding:'16px 40px' }}>
                REGISTER INTEREST <ArrowRight size={18}/>
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
