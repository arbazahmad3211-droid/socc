import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import GlobalContactForm from '../components/GlobalContactForm';
import {
  Lock, Key, UserX, ArrowUp, Ticket, Fingerprint, ShieldAlert, Shield,
  Users, Cloud, Database, Server, Network, Monitor,
  Briefcase, Globe, Award, ArrowRight, CheckCircle, XCircle,
  Home, ChevronRight as Breadcrumb, AlertTriangle, Settings2,
  GraduationCap, FlaskConical, FileText,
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
      <section style={{ position: 'relative', overflow: 'hidden', background: '#060810', minHeight: 600 }}>
        {/* Full-width Background Image */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <img
            src="/assets/Images/iam-hero.png"
            alt="IAM Specialist"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
          />
          {/* Gradient overlay to keep left text readable while showing image */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(6,8,16,0.95) 0%, rgba(6,8,16,0.8) 40%, rgba(6,8,16,0.2) 65%, transparent 100%)' }} />
        </div>

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'stretch', minHeight: 600 }}>
          {/* LEFT — content */}
          <div style={{ flex: '0 0 50%', maxWidth: '800px', background: 'transparent', padding: '40px 40px 40px 90px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

            {/* Top badge */}
            <div className="iam-hero-line" style={{ animationDelay: '0ms', marginBottom: 24 }}>
              <span style={{
                display: 'inline-block',
                background: 'rgba(255,102,0,0.18)',
                border: '1px solid rgba(255,102,0,0.5)',
                borderRadius: 4,
                padding: '5px 14px',
                fontSize: 11,
                fontWeight: 800,
                color: '#ff8c42',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}>
                IAM PROFESSIONAL CERTIFICATION PROGRAM
              </span>
            </div>

            {/* Main heading */}
            <h1 style={{ fontWeight: 900, lineHeight: 0.95, marginBottom: 18, textTransform: 'uppercase' }}>
              <span className="iam-hero-line" style={{ animationDelay: '160ms', display: 'block', fontSize: 'clamp(48px, 6.5vw, 86px)', color: 'var(--orange)' }}>IAM</span>
              <span className="iam-hero-line" style={{ animationDelay: '280ms', display: 'block', fontSize: 'clamp(48px, 6.5vw, 86px)', color: '#fff' }}>SPECIALIST</span>
            </h1>

            {/* Stacked taglines */}
            <div className="iam-hero-line" style={{ animationDelay: '380ms', marginBottom: 20 }}>
              {['SECURE IDENTITIES.', 'CONTROL ACCESS.', 'ENABLE TRUST.'].map(line => (
                <p key={line} style={{ fontSize: 'clamp(14px, 1.7vw, 21px)', fontWeight: 800, color: '#fff', lineHeight: 1.35, margin: 0 }}>{line}</p>
              ))}
            </div>

            {/* Description */}
            <p className="iam-hero-line" style={{ animationDelay: '530ms', fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 1.78, marginBottom: 30, maxWidth: 510 }}>
              Master Identity &amp; Access Management, Zero Trust, Privileged Access Management, Authentication Security and Identity Governance.
            </p>

            {/* CTA button */}
            <div className="iam-hero-line" style={{ animationDelay: '640ms' }}>
              <a href="#register" style={{
                display: 'inline-flex', alignItems: 'center', gap: 9,
                background: 'var(--orange)',
                color: '#fff',
                fontWeight: 800,
                fontSize: 13,
                padding: '13px 24px',
                borderRadius: 6,
                textDecoration: 'none',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}>
                <Users size={15} /> REGISTER INTEREST <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE ENVIRONMENT STRIP ── */}
      <section style={{ background: '#080b15', borderTop: '1px solid rgba(255,102,0,0.22)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 40px', display: 'flex', alignItems: 'center', minHeight: 96 }}>

          {/* Left: hexagonal cyber ring + heading */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, paddingRight: 36, borderRight: '1px solid rgba(255,255,255,0.09)', flexShrink: 0 }}>
            {/* Hex cyber ring icon */}
            <div style={{ position: 'relative', width: 64, height: 64, flexShrink: 0 }}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                {/* Outer hexagonal ring */}
                <polygon points="32,4 57,18 57,46 32,60 7,46 7,18" stroke="#1e88e5" strokeWidth="1.5" fill="rgba(30,136,229,0.07)" />
                {/* Inner subtle ring */}
                <polygon points="32,12 50,22 50,42 32,52 14,42 14,22" stroke="rgba(30,136,229,0.3)" strokeWidth="0.8" fill="none" />
                {/* 3-person group: center person */}
                <circle cx="32" cy="24" r="5" stroke="#1e88e5" strokeWidth="1.6" fill="none"/>
                <path d="M22 40c0-5 4.5-8 10-8s10 3 10 8" stroke="#1e88e5" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
                {/* Left person (smaller) */}
                <circle cx="20" cy="27" r="3.5" stroke="#1e88e5" strokeWidth="1.4" fill="none"/>
                <path d="M13.5 40c0-3.5 2.8-5.5 6.5-5.5" stroke="#1e88e5" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                {/* Right person (smaller) */}
                <circle cx="44" cy="27" r="3.5" stroke="#1e88e5" strokeWidth="1.4" fill="none"/>
                <path d="M50.5 40c0-3.5-2.8-5.5-6.5-5.5" stroke="#1e88e5" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
            <p style={{ fontSize: 13, fontWeight: 900, color: '#fff', textTransform: 'uppercase', lineHeight: 1.3, letterSpacing: '0.3px', margin: 0 }}>
              TRAIN INSIDE A<br />
              <span style={{ color: 'var(--orange)' }}>LIVE IAM</span><br />
              ENVIRONMENT
            </p>
          </div>

          {/* Middle: 5 labelled icons — all orange */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {[
              {
                label: 'REAL USERS',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <circle cx="13" cy="9" r="4" stroke="#ff6600" strokeWidth="1.5"/>
                    <path d="M5 23c0-4.5 3.5-7 8-7s8 2.5 8 7" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="5.5" cy="11.5" r="2.8" stroke="#ff6600" strokeWidth="1.3"/>
                    <path d="M1 22c0-3 2-4.5 4.5-4.5" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    <circle cx="20.5" cy="11.5" r="2.8" stroke="#ff6600" strokeWidth="1.3"/>
                    <path d="M25 22c0-3-2-4.5-4.5-4.5" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: 'REAL\nIDENTITIES',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <rect x="3" y="6" width="20" height="14" rx="2" stroke="#ff6600" strokeWidth="1.5"/>
                    <circle cx="9" cy="13" r="3" stroke="#ff6600" strokeWidth="1.3"/>
                    <line x1="14" y1="10" x2="21" y2="10" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    <line x1="14" y1="13" x2="21" y2="13" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    <line x1="14" y1="16" x2="18" y2="16" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: 'REAL ACCESS\nREQUESTS',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <rect x="4" y="3" width="18" height="20" rx="2" stroke="#ff6600" strokeWidth="1.5"/>
                    <line x1="8" y1="9" x2="18" y2="9" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    <line x1="8" y1="13" x2="18" y2="13" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    <path d="M8 18 L10 20 L14 16" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
              {
                label: 'REAL GOVERNANCE\nWORKFLOWS',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <path d="M13 3L4 7v8c0 5 3.5 9.5 9 11 5.5-1.5 9-6 9-11V7Z" stroke="#ff6600" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M9 13 L11.5 15.5 L17 10" stroke="#ff6600" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
              {
                label: 'REAL SECURITY\nDECISIONS',
                icon: (
                  <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                    <circle cx="13" cy="13" r="10" stroke="#ff6600" strokeWidth="1.5"/>
                    <circle cx="13" cy="13" r="6" stroke="#ff6600" strokeWidth="1.3"/>
                    <circle cx="13" cy="13" r="2.5" fill="#ff6600"/>
                    <line x1="13" y1="2" x2="13" y2="5" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="13" y1="21" x2="13" y2="24" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="2" y1="13" x2="5" y2="13" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                    <line x1="21" y1="13" x2="24" y2="13" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ),
              },
            ].map(({ icon, label }, i) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, padding: '0 24px', borderRight: i < 4 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                {icon}
                <p style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.9px', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.35, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Right: NOT A CLASSROOM */}
          <div style={{ paddingLeft: 36, borderLeft: '1px solid rgba(255,255,255,0.09)', flexShrink: 0 }}>
            <p style={{ fontSize: 14, fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.4, letterSpacing: '0.3px', margin: 0 }}>
              <span style={{ color: 'var(--orange)' }}>NOT</span> <span style={{ color: '#fff' }}>A CLASSROOM.</span><br />
              <span style={{ color: 'var(--orange)' }}>NOT</span> <span style={{ color: '#fff' }}>A SIMULATION.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── PERIMETER + EXPERIENCE SECTION ── */}
      <section style={{ background: '#07090f', borderTop: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Top two-column row */}
        <div style={{ padding: '28px 40px 0 90px', display: 'flex' }}>

          {/* LEFT – Identity is the new security perimeter */}
          <div style={{ flex: '0 0 46%', paddingRight: 40, borderRight: '1px solid rgba(255,255,255,0.08)', paddingBottom: 24 }}>
            <h2 style={{ fontSize: 'clamp(15px, 1.8vw, 20px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.25, marginBottom: 22 }}>
              <span style={{ color: '#fff' }}>IDENTITY IS THE NEW</span><br />
              <span style={{ color: 'var(--orange)' }}>SECURITY PERIMETER</span>
            </h2>
            <div style={{ display: 'flex', gap: 0 }}>
              {[
                {
                  label: 'STOLEN\nCREDENTIALS',
                  icon: (
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                      {/* Diagonal key */}
                      <circle cx="11" cy="11" r="6.5" stroke="#ff6600" strokeWidth="1.6" fill="none"/>
                      <circle cx="11" cy="11" r="3" stroke="#ff6600" strokeWidth="1.3" fill="none"/>
                      <line x1="15.5" y1="15.5" x2="28" y2="28" stroke="#ff6600" strokeWidth="1.6" strokeLinecap="round"/>
                      <line x1="23" y1="23" x2="23" y2="27" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="26" y1="26" x2="26" y2="30" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'PRIVILEGE\nESCALATION',
                  icon: (
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                      {/* Bar chart with upward arrow */}
                      <rect x="4" y="20" width="5" height="10" rx="1" stroke="#ff6600" strokeWidth="1.5" fill="none"/>
                      <rect x="11" y="14" width="5" height="16" rx="1" stroke="#ff6600" strokeWidth="1.5" fill="none"/>
                      <rect x="18" y="8" width="5" height="22" rx="1" stroke="#ff6600" strokeWidth="1.5" fill="none"/>
                      <path d="M26 14 L29 8 L32 14" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      <line x1="29" y1="8" x2="29" y2="22" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'UNAUTHORIZED\nACCESS',
                  icon: (
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                      {/* Door with arrow entering */}
                      <rect x="8" y="4" width="16" height="26" rx="1.5" stroke="#ff6600" strokeWidth="1.5" fill="none"/>
                      <circle cx="20" cy="17" r="1.5" fill="#ff6600"/>
                      <line x1="1" y1="17" x2="10" y2="17" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M6 13 L10 17 L6 21" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                  ),
                },
                {
                  label: 'INSIDER\nTHREATS',
                  icon: (
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                      {/* Person with hood/hat */}
                      <circle cx="17" cy="10" r="5.5" stroke="#ff6600" strokeWidth="1.5" fill="none"/>
                      {/* Hood arc over head */}
                      <path d="M9 10 Q17 2 25 10" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                      <path d="M7 30c0-6 4-10 10-10s10 4 10 10" stroke="#ff6600" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                      {/* Warning triangle */}
                      <path d="M24 20 L28 27 L20 27 Z" stroke="#ff6600" strokeWidth="1.3" strokeLinejoin="round" fill="none"/>
                      <line x1="24" y1="22.5" x2="24" y2="25" stroke="#ff6600" strokeWidth="1.2" strokeLinecap="round"/>
                      <circle cx="24" cy="26.2" r="0.6" fill="#ff6600"/>
                    </svg>
                  ),
                },
                {
                  label: 'IDENTITY\nABUSE',
                  icon: (
                    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
                      {/* ID Badge / card */}
                      <rect x="5" y="6" width="24" height="22" rx="2" stroke="#ff6600" strokeWidth="1.5" fill="none"/>
                      {/* Photo circle on left */}
                      <circle cx="13" cy="15" r="4" stroke="#ff6600" strokeWidth="1.3" fill="none"/>
                      {/* Lines on right */}
                      <line x1="19" y1="12" x2="26" y2="12" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="19" y1="15.5" x2="26" y2="15.5" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="19" y1="19" x2="23" y2="19" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                      {/* Bottom strip */}
                      <rect x="5" y="22" width="24" height="6" rx="0 0 2 2" fill="rgba(255,102,0,0.12)" stroke="#ff6600" strokeWidth="1"/>
                    </svg>
                  ),
                },
              ].map(({ icon, label }) => (
                <div key={label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  {icon}
                  <p style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.8px', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.35, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT – What You'll Experience */}
          <div style={{ flex: 1, paddingLeft: 40, paddingBottom: 24 }}>
            <h2 style={{ fontSize: 'clamp(15px, 1.8vw, 20px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.25, marginBottom: 22 }}>
              <span style={{ color: '#fff' }}>WHAT </span>
              <span style={{ color: 'var(--orange)' }}>YOU'LL</span>
              <span style={{ color: '#fff' }}> EXPERIENCE</span>
            </h2>
            <div style={{ display: 'flex', gap: 0 }}>
              {[
                {
                  label: 'AUTHENTICATION',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <path d="M18 3L5 9v10c0 7 5.5 13 13 15 7.5-2 13-8 13-15V9Z" stroke="#1e88e5" strokeWidth="1.6" strokeLinejoin="round" fill="rgba(30,136,229,0.1)"/>
                      <path d="M12 18 L15.5 21.5 L24 13" stroke="#1e88e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'PRIVILEGED\nACCESS',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <rect x="9" y="16" width="18" height="14" rx="2.5" stroke="#1e88e5" strokeWidth="1.6" fill="rgba(30,136,229,0.1)"/>
                      <path d="M13 16v-5a5 5 0 0110 0v5" stroke="#1e88e5" strokeWidth="1.6" strokeLinecap="round"/>
                      <circle cx="18" cy="23" r="2.5" fill="#1e88e5"/>
                      <line x1="18" y1="25.5" x2="18" y2="28" stroke="#1e88e5" strokeWidth="1.6" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'IDENTITY\nGOVERNANCE',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="12" r="5" stroke="#1e88e5" strokeWidth="1.6" fill="none"/>
                      <path d="M8 30c0-5.5 4.5-9 10-9s10 3.5 10 9" stroke="#1e88e5" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
                      <circle cx="8" cy="15" r="3.5" stroke="#1e88e5" strokeWidth="1.4" fill="none"/>
                      <path d="M3 29c0-3.5 2.2-5.5 5-5.5" stroke="#1e88e5" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                      <circle cx="28" cy="15" r="3.5" stroke="#1e88e5" strokeWidth="1.4" fill="none"/>
                      <path d="M33 29c0-3.5-2.2-5.5-5-5.5" stroke="#1e88e5" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                    </svg>
                  ),
                },
                {
                  label: 'ZERO TRUST',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <path d="M18 3L5 9v10c0 7 5.5 13 13 15 7.5-2 13-8 13-15V9Z" stroke="#1e88e5" strokeWidth="1.6" strokeLinejoin="round" fill="rgba(30,136,229,0.08)"/>
                    </svg>
                  ),
                },
                {
                  label: 'COMPLIANCE\n& AUDIT',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <rect x="9" y="4" width="18" height="28" rx="2" stroke="#1e88e5" strokeWidth="1.6" fill="rgba(30,136,229,0.08)"/>
                      <path d="M13 12 L15 14 L19 10" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M13 18 L15 20 L19 16" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M13 24 L15 26 L19 22" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="21" y1="12" x2="25" y2="12" stroke="#1e88e5" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="21" y1="18" x2="25" y2="18" stroke="#1e88e5" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="21" y1="24" x2="25" y2="24" stroke="#1e88e5" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'IDENTITY THREAT\nDETECTION',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <circle cx="18" cy="18" r="13" stroke="#1e88e5" strokeWidth="1.6" fill="rgba(30,136,229,0.08)"/>
                      <circle cx="18" cy="18" r="8" stroke="#1e88e5" strokeWidth="1.3" fill="none"/>
                      <circle cx="18" cy="18" r="3" fill="#1e88e5"/>
                      <line x1="18" y1="4" x2="18" y2="8" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="18" y1="28" x2="18" y2="32" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="4" y1="18" x2="8" y2="18" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="28" y1="18" x2="32" y2="18" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                },
              ].map(({ icon, label }) => (
                <div key={label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                  {/* Blue circular container */}
                  <div style={{ width: 56, height: 56, borderRadius: '50%', border: '1.8px solid rgba(30,136,229,0.6)', background: 'rgba(10,20,50,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {icon}
                  </div>
                  <p style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.8px', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.35, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar – 5 stats */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', background: '#060810' }}>
          <div style={{ padding: '0 40px 0 90px', display: 'flex', alignItems: 'center', minHeight: 68 }}>
            {[
              {
                label1: '40-HOUR', label2: 'EXPERT TRAINING',
                icon: (
                  <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
                    {/* Mortarboard graduation cap */}
                    {/* Flat top board */}
                    <polygon points="12,2 22,7 12,12 2,7" stroke="#ff6600" strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
                    {/* Cap base arc */}
                    <path d="M6 9.5v5c0 2.5 2.5 4.5 6 4.5s6-2 6-4.5v-5" stroke="#ff6600" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                    {/* Tassel string on right */}
                    <line x1="22" y1="7" x2="22" y2="13" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    {/* Tassel end ball */}
                    <circle cx="22" cy="14" r="1.2" fill="#ff6600"/>
                  </svg>
                ),
              },
              {
                label1: 'HANDS-ON', label2: 'LABS',
                icon: (
                  <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                    {/* Conical flask body */}
                    <path d="M8 2 L8 9 L3 18 C2.2 19.5 3.3 21.5 5 21.5 H17 C18.7 21.5 19.8 19.5 19 18 L14 9 L14 2 Z" stroke="#ff6600" strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
                    {/* Neck top line */}
                    <line x1="7" y1="4" x2="15" y2="4" stroke="#ff6600" strokeWidth="1.3" strokeLinecap="round"/>
                    {/* Liquid level line */}
                    <path d="M5 16 Q11 14 17 16" stroke="#ff6600" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
                    {/* Bubbles inside */}
                    <circle cx="9" cy="18" r="1" fill="#ff6600"/>
                    <circle cx="13" cy="17.5" r="0.8" fill="#ff6600"/>
                    <circle cx="11" cy="19.5" r="0.7" fill="#ff6600"/>
                  </svg>
                ),
              },
              {
                label1: 'EXAM PREP', label2: 'COACHING',
                icon: (
                  <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                    {/* Document */}
                    <rect x="2" y="1" width="14" height="18" rx="1.5" stroke="#ff6600" strokeWidth="1.4" fill="none"/>
                    {/* Lines on document */}
                    <line x1="5" y1="6" x2="13" y2="6" stroke="#ff6600" strokeWidth="1.2" strokeLinecap="round"/>
                    <line x1="5" y1="9" x2="13" y2="9" stroke="#ff6600" strokeWidth="1.2" strokeLinecap="round"/>
                    <line x1="5" y1="12" x2="10" y2="12" stroke="#ff6600" strokeWidth="1.2" strokeLinecap="round"/>
                    {/* Pencil writing at bottom-right */}
                    <path d="M13 16 L19 10 L21 12 L15 18 Z" stroke="#ff6600" strokeWidth="1.3" strokeLinejoin="round" fill="none"/>
                    <path d="M13 16 L12 20 L16 19 Z" stroke="#ff6600" strokeWidth="1.2" strokeLinejoin="round" fill="none"/>
                    <line x1="19" y1="10" x2="21" y2="8" stroke="#ff6600" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label1: '1-YEAR COMMUNITY', label2: 'MEMBERSHIP',
                icon: (
                  <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
                    {/* Left person */}
                    <circle cx="8" cy="6" r="4" stroke="#ff6600" strokeWidth="1.4" fill="none"/>
                    <path d="M1 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" stroke="#ff6600" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                    {/* Right person (slightly offset, overlapping) */}
                    <circle cx="18" cy="6" r="4" stroke="#ff6600" strokeWidth="1.4" fill="none"/>
                    <path d="M11 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" stroke="#ff6600" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                  </svg>
                ),
              },
              {
                label1: 'JOB-READY', label2: 'SKILLS',
                icon: (
                  <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
                    {/* Briefcase body */}
                    <rect x="2" y="8" width="20" height="13" rx="2" stroke="#ff6600" strokeWidth="1.4" fill="none"/>
                    {/* Handle arc */}
                    <path d="M8 8 V5 a4 4 0 0 1 8 0 V8" stroke="#ff6600" strokeWidth="1.4" strokeLinecap="round" fill="none"/>
                    {/* Center horizontal clasp bar */}
                    <line x1="2" y1="14.5" x2="22" y2="14.5" stroke="#ff6600" strokeWidth="1.3"/>
                    {/* Clasp buckle in center */}
                    <rect x="9.5" y="12.5" width="5" height="4" rx="1" stroke="#ff6600" strokeWidth="1.2" fill="rgba(255,102,0,0.15)"/>
                  </svg>
                ),
              },
            ].map(({ icon, label1, label2 }, i) => (
              <div key={label1} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', borderRight: i < 4 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                {/* Orange-bordered square container */}
                <div style={{ width: 38, height: 38, borderRadius: 6, border: '1.5px solid rgba(255,102,0,0.5)', background: 'rgba(255,102,0,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {icon}
                </div>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 900, color: '#fff', letterSpacing: '0.5px', textTransform: 'uppercase', lineHeight: 1.2, margin: 0 }}>{label1}</p>
                  <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.42)', letterSpacing: '0.5px', textTransform: 'uppercase', lineHeight: 1.2, margin: 0 }}>{label2}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6 MODULES PROGRESSIVE MASTERY ── */}
      <section style={{ background: '#060810', borderTop: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', padding: '40px 40px 28px' }}>
          <h2 style={{ fontSize: 'clamp(26px, 3.8vw, 52px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.0, marginBottom: 12 }}>
            <span style={{ color: '#fff' }}>6 MODULES. </span>
            <span style={{ color: 'var(--orange)' }}>PROGRESSIVE MASTERY.</span>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.48)', lineHeight: 1.6, margin: 0 }}>
            From IAM fundamentals to Zero Trust and identity security operations.
          </p>
        </div>

        {/* 6 Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          {[
            {
              num: '01', color: '#7c3aed',
              title: 'FOUNDATIONS OF IDENTITY & ACCESS MANAGEMENT',
              bullets: ['IAM concepts & architecture', 'Directory services (AD, LDAP)', 'Identity lifecycle management', 'Federation (SAML, OAuth, OIDC)'],
              week: 1,
              icon: <img src="/assets/Images/iam-module-01-icon.png" alt="Module 01" style={{ width: 220, height: 220, objectFit: 'contain' }} />,
            },
            {
              num: '02', color: '#2563eb',
              title: 'AUTHENTICATION, MFA & CREDENTIAL SECURITY',
              bullets: ['Authentication methods & factors', 'MFA (TOTP, FIDO2, WebAuthn)', 'Passwords & passkeys', 'Credential attacks & defenses'],
              week: 2,
              icon: <img src="/assets/Images/iam-module-02-icon.png" alt="Module 02" style={{ width: 220, height: 220, objectFit: 'contain' }} />,
            },
            {
              num: '03', color: '#0891b2',
              title: 'AUTHORIZATION, RBAC, ABAC & PRIVILEGED ACCESS',
              bullets: ['RBAC, ABAC & policy models', 'PAM solutions & JIT access', 'Least privilege & access reviews', 'Access governance operations'],
              week: 3,
              icon: <img src="/assets/Images/iam-module-03-icon.png" alt="Module 03" style={{ width: 220, height: 220, objectFit: 'contain' }} />,
            },
            {
              num: '04', color: '#ea580c',
              title: 'ZERO TRUST & IDENTITY GOVERNANCE',
              bullets: ['NIST SP 800-207 Zero Trust', 'IGA platforms & workflows', 'SoD controls & certifications', 'Compliance (GDPR, HIPAA, SOX)'],
              week: 4,
              icon: <img src="/assets/Images/iam-module-04-icon.png" alt="Module 04" style={{ width: 220, height: 220, objectFit: 'contain' }} />,
            },
            {
              num: '05', color: '#dc2626',
              title: 'IAM THREAT LANDSCAPE & SECURITY OPERATIONS',
              bullets: ['Identity attacks (MITRE ATT&CK)', 'SSO & federation vulnerabilities', 'SIEM integration & monitoring', 'Incident response & threat hunting'],
              week: 5,
              icon: <img src="/assets/Images/iam-module-05-icon.png" alt="Module 05" style={{ width: 220, height: 220, objectFit: 'contain' }} />,
            },
            {
              num: '06', color: '#d97706',
              title: 'EXAM PREPARATION & PRACTICAL APPLICATION',
              bullets: ['Full-length practice exams', 'Domain reviews & key concepts', 'Capstone labs & scenarios', 'Real-world industry use cases'],
              week: 6,
              icon: <img src="/assets/Images/iam-module-06-icon.png" alt="Module 06" style={{ width: 220, height: 220, objectFit: 'contain' }} />,
            },
          ].map((mod, i) => (
            <div key={mod.num} style={{
              background: '#0a0c14',
              borderRight: i < 5 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              display: 'flex',
              flexDirection: 'column',
            }}>
              {/* Top color bar */}
              <div style={{ height: 3, background: mod.color }} />

              <div style={{ padding: '14px 14px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>

                {/* Number (large orange) + Title inline */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 14 }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: mod.color, lineHeight: 1.1, flexShrink: 0, letterSpacing: '-0.5px' }}>
                    {mod.num}
                  </span>
                  <p style={{ fontSize: 9.5, fontWeight: 900, color: '#fff', textTransform: 'uppercase', lineHeight: 1.38, letterSpacing: '0.4px', margin: 0 }}>
                    {mod.title}
                  </p>
                </div>

                {/* Icon — centered */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '10px 0 14px' }}>
                  {mod.icon}
                </div>

                {/* Bullets */}
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 14px', flex: 1 }}>
                  {mod.bullets.map(b => (
                    <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginBottom: 6 }}>
                      <span style={{ color: 'var(--orange)', fontSize: 11, lineHeight: 1.4, flexShrink: 0, marginTop: 1 }}>•</span>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom: clock icon + hours + week — no tinted bg */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={mod.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span style={{ fontSize: 9, fontWeight: 800, color: mod.color, letterSpacing: '1px', textTransform: 'uppercase' }}>6 HOURS</span>
                <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.22)' }}>•</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>WEEK {mod.week}</span>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ── TECHNOLOGIES & PLATFORMS ── */}
      <section style={{ background: '#07090f', borderTop: '1px solid rgba(255,255,255,0.06)' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', padding: '36px 40px 26px' }}>
          <div style={{ marginBottom: 14 }}>
            <span style={{ display: 'inline-block', background: 'rgba(255,102,0,0.18)', border: '1px solid rgba(255,102,0,0.45)', borderRadius: 4, padding: '4px 13px', fontSize: 10, fontWeight: 800, color: '#ff8c42', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
              TOOLS & PLATFORMS
            </span>
          </div>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 42px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.1, marginBottom: 10 }}>
            <span style={{ color: '#fff' }}>TECHNOLOGIES & PLATFORMS </span>
            <span style={{ color: 'var(--orange)' }}>YOU'LL MASTER</span>
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0 }}>
            Work with industry-leading identity and security technologies used by modern enterprises.
          </p>
        </div>

        {/* 5-column technology grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>

          {/* Col 1: Identity Platforms */}
          <div style={{ padding: '20px 16px', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
              <Users size={12} style={{ color: 'rgba(255,255,255,0.45)' }} strokeWidth={1.5} />
              <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', textTransform: 'uppercase' }}>IDENTITY PLATFORMS</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'nowrap' }}>
              {[
                { src: '/assets/Images/icon-entra-id.png',         label: 'Microsoft\nEntra ID' },
                { src: '/assets/Images/icon-active-directory.png', label: 'Active\nDirectory' },
                { src: '/assets/Images/icon-ldap.png',             label: 'LDAP' },
              ].map(({ src, label }, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 0 }}>
                  <img src={src} alt={label} style={{ width: 100, height: 100, objectFit: 'contain', flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.38)', lineHeight: 1.55, margin: 0 }}>Manage identities across users, groups, and devices.</p>
          </div>

          {/* Col 2: Federation & Standards */}
          <div style={{ padding: '20px 16px', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
              <Network size={12} style={{ color: 'rgba(255,255,255,0.45)' }} strokeWidth={1.5} />
              <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', textTransform: 'uppercase' }}>FEDERATION & STANDARDS</span>
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
              {[
                { src: '/assets/Images/icon-saml.png',    label: 'SAML 2.0' },
                { src: '/assets/Images/icon-oauth.png',   label: 'OAuth 2.0' },
                { src: '/assets/Images/icon-openid.png',  label: 'OpenID\nConnect' },
                { src: '/assets/Images/icon-scim.png',    label: 'SCIM' },
              ].map(({ src, label }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 0 }}>
                  <img src={src} alt={label} style={{ width: 100, height: 100, objectFit: 'contain', flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.38)', lineHeight: 1.55, margin: 0 }}>Enable secure access and federation across systems and applications.</p>
          </div>

          {/* Col 3: Privileged Access Management */}
          <div style={{ padding: '20px 16px', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
              <Lock size={12} style={{ color: 'rgba(255,255,255,0.45)' }} strokeWidth={1.5} />
              <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', textTransform: 'uppercase' }}>PRIVILEGED ACCESS MANAGEMENT</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'nowrap' }}>
              {[
                { src: '/assets/Images/icon-cyberark.png',    label: 'CyberArk' },
                { src: '/assets/Images/icon-beyondtrust.png', label: 'BeyondTrust' },
                { src: '/assets/Images/icon-delinea.png',     label: 'Delinea' },
              ].map(({ src, label }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 0 }}>
                  <img src={src} alt={label} style={{ width: 100, height: 100, objectFit: 'contain', flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.38)', lineHeight: 1.55, margin: 0 }}>Secure, monitor and govern privileged access at scale.</p>
          </div>

          {/* Col 4: Security & Operations */}
          <div style={{ padding: '20px 16px', borderRight: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
              <ShieldAlert size={12} style={{ color: 'rgba(255,255,255,0.45)' }} strokeWidth={1.5} />
              <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', textTransform: 'uppercase' }}>SECURITY & OPERATIONS</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'nowrap' }}>
              {[
                { Icon: Monitor,       label: 'SIEM\nIntegration', color: '#22c55e' },
                { Icon: Users,         label: 'UEBA',              color: '#38bdf8' },
                { Icon: AlertTriangle, label: 'MITRE\nATT&CK',     color: '#f97316' },
              ].map(({ Icon, label, color }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 0 }}>
                  <div style={{ width: 100, height: 100, borderRadius: 10, background: `${color}14`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={42} style={{ color }} strokeWidth={1.5} />
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.38)', lineHeight: 1.55, margin: 0 }}>Detect, analyse and respond to identity-based threats.</p>
          </div>

          {/* Col 5: Cloud & Directory Services */}
          <div style={{ padding: '20px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
              <Cloud size={12} style={{ color: 'rgba(255,255,255,0.45)' }} strokeWidth={1.5} />
              <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', textTransform: 'uppercase' }}>CLOUD & DIRECTORY SERVICES</span>
            </div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 14, flexWrap: 'nowrap' }}>
              {[
                { src: '/assets/Images/icon-aws.png',          label: 'AWS' },
                { src: '/assets/Images/icon-azure.png',        label: 'Azure' },
                { src: '/assets/Images/icon-google-cloud.png', label: 'Google\nCloud' },
              ].map(({ src, label }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 0 }}>
                  <img src={src} alt={label} style={{ width: 100, height: 100, objectFit: 'contain', flexShrink: 0 }} />
                  <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.75)', textAlign: 'center', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{label}</span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.38)', lineHeight: 1.55, margin: 0 }}>Integrate identity across cloud, hybrid and on-prem environments.</p>
          </div>
        </div>

        {/* Bottom 5 feature cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', background: '#060810' }}>
          {[
            { Icon: ShieldAlert,  color: '#f97316', title: 'Industry-Standard Frameworks',  desc: 'NIST SP 800-63, ISO 27001, NIST SP 800-207, MITRE ATT&CK' },
            { Icon: FlaskConical, color: '#22c55e', title: 'Hands-On Lab Experience',        desc: 'Practice with real-world tools and scenarios' },
            { Icon: Briefcase,    color: '#38bdf8', title: 'Job-Ready Skills',               desc: 'Build capabilities that employers demand' },
            { Icon: Award,        color: '#a78bfa', title: 'Certification Aligned',          desc: 'Prepare for leading IAM industry certifications' },
            { Icon: Globe,        color: '#f59e0b', title: 'Real-World Application',         desc: 'Use cases from finance, healthcare, cloud & beyond' },
          ].map(({ Icon, color, title, desc }, i) => (
            <div key={title} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '18px 16px', borderRight: i < 4 ? '1px solid rgba(255,255,255,0.07)' : 'none', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${color}18`, border: `1.5px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={16} style={{ color }} strokeWidth={1.5} />
              </div>
              <div>
                <p style={{ fontSize: 11, fontWeight: 800, color: '#fff', lineHeight: 1.3, marginBottom: 5 }}>{title}</p>
                <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', lineHeight: 1.5, margin: 0 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── REAL-WORLD IDENTITY THREATS ── */}
      <section style={{ background: 'linear-gradient(180deg, #07091a 0%, #060c1a 60%, #07091a 100%)', borderTop: '2px solid rgba(255,102,0,0.3)', padding: '44px 0 48px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 36px' }}>

          {/* Badge + Heading */}
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <span style={{ display: 'inline-block', background: 'rgba(255,102,0,0.15)', border: '1px solid rgba(255,102,0,0.45)', borderRadius: 4, padding: '4px 14px', fontSize: 10, fontWeight: 800, color: '#ff8c42', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 14 }}>
              REAL-WORLD IDENTITY THREATS
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 3.4vw, 46px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.4px', lineHeight: 1.1, margin: 0 }}>
              <span style={{ color: '#fff' }}>REAL THREATS. REAL ATTACKS. </span>
              <span style={{ color: 'var(--orange)' }}>REAL IMPACT.</span>
            </h2>
          </div>

          {/* 6 Threat Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden' }}>
            {[
              {
                label: 'CREDENTIAL\nSTUFFING',
                color: '#ef4444',
                borderColor: 'rgba(239,68,68,0.45)',
                bg: 'rgba(239,68,68,0.07)',
                icon: (
                  <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
                    <rect width="62" height="62" rx="10" fill="rgba(239,68,68,0.08)"/>
                    <circle cx="31" cy="20" r="8" stroke="#ef4444" strokeWidth="1.6"/>
                    <path d="M15 46c0-9 7-14 16-14s16 5 16 14" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
                    <rect x="20" y="36" width="22" height="10" rx="3" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="1.2"/>
                    <circle cx="24" cy="41" r="1.3" fill="#ef4444"/>
                    <circle cx="31" cy="41" r="1.3" fill="#ef4444"/>
                    <circle cx="38" cy="41" r="1.3" fill="#ef4444"/>
                    <path d="M39 29l4 2-4 2" stroke="#ef4444" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M39 31h6" stroke="#ef4444" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: 'PRIVILEGE\nESCALATION',
                color: '#f97316',
                borderColor: 'rgba(249,115,22,0.45)',
                bg: 'rgba(249,115,22,0.07)',
                icon: (
                  <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
                    <rect width="62" height="62" rx="10" fill="rgba(249,115,22,0.08)"/>
                    <circle cx="31" cy="18" r="6.5" stroke="#f97316" strokeWidth="1.6"/>
                    <path d="M20 48v-6l4-4 4 2 4-4 4 2 4-4v6" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M36 22l7-7M43 15v5M43 15h-5" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="43" cy="15" r="4" stroke="#f97316" strokeWidth="1.2" fill="rgba(249,115,22,0.15)"/>
                  </svg>
                ),
              },
              {
                label: 'GOLDEN\nTICKET ATTACK',
                color: '#f59e0b',
                borderColor: 'rgba(245,158,11,0.45)',
                bg: 'rgba(245,158,11,0.07)',
                icon: (
                  <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
                    <rect width="62" height="62" rx="10" fill="rgba(245,158,11,0.08)"/>
                    <rect x="10" y="22" width="42" height="20" rx="4" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1.5"/>
                    <circle cx="10" cy="32" r="4" fill="#07091a" stroke="#f59e0b" strokeWidth="1.3"/>
                    <circle cx="52" cy="32" r="4" fill="#07091a" stroke="#f59e0b" strokeWidth="1.3"/>
                    <line x1="10" y1="32" x2="52" y2="32" stroke="rgba(245,158,11,0.3)" strokeWidth="1" strokeDasharray="3 2"/>
                    <path d="M27 27l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" fill="#f59e0b"/>
                    <path d="M38 28l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="rgba(245,158,11,0.6)"/>
                  </svg>
                ),
              },
              {
                label: 'PASS-THE-HASH /\nKERBEROASTING',
                color: '#a855f7',
                borderColor: 'rgba(168,85,247,0.45)',
                bg: 'rgba(168,85,247,0.07)',
                icon: (
                  <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
                    <rect width="62" height="62" rx="10" fill="rgba(168,85,247,0.08)"/>
                    <rect x="18" y="28" width="26" height="20" rx="3" stroke="#a855f7" strokeWidth="1.5"/>
                    <path d="M24 28v-6a7 7 0 0114 0v6" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="31" cy="38" r="3.5" fill="rgba(168,85,247,0.2)" stroke="#a855f7" strokeWidth="1.3"/>
                    <line x1="31" y1="41.5" x2="31" y2="45" stroke="#a855f7" strokeWidth="1.4" strokeLinecap="round"/>
                    <path d="M14 20h4M44 20h4M14 44h4M44 44h4" stroke="rgba(168,85,247,0.5)" strokeWidth="1.2" strokeLinecap="round"/>
                    <path d="M8 14l3 3M51 14l-3 3M8 48l3-3M51 48l-3-3" stroke="rgba(168,85,247,0.35)" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: 'MFA\nBYPASS',
                color: '#38bdf8',
                borderColor: 'rgba(56,189,248,0.45)',
                bg: 'rgba(56,189,248,0.07)',
                icon: (
                  <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
                    <rect width="62" height="62" rx="10" fill="rgba(56,189,248,0.08)"/>
                    <path d="M31 14c-8 0-15 7-15 15s7 15 15 15 15-7 15-15" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M31 18c-6 0-11 5-11 11s5 11 11 11 11-5 11-11" stroke="#38bdf8" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="2 2"/>
                    <path d="M31 22c-4 0-7 3-7 7s3 7 7 7 7-3 7-7" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round"/>
                    <circle cx="31" cy="29" r="3" fill="#38bdf8"/>
                    <path d="M42 20l4-4M46 16l-5 1 1-5" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="46" cy="16" r="6" stroke="#ef4444" strokeWidth="1.2" fill="rgba(239,68,68,0.1)"/>
                    <path d="M43 19l6-6" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round"/>
                    <path d="M43 13l6 6" stroke="#ef4444" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: 'INSIDER\nTHREATS',
                color: '#14b8a6',
                borderColor: 'rgba(20,184,166,0.45)',
                bg: 'rgba(20,184,166,0.07)',
                icon: (
                  <svg width="62" height="62" viewBox="0 0 62 62" fill="none">
                    <rect width="62" height="62" rx="10" fill="rgba(20,184,166,0.08)"/>
                    <circle cx="31" cy="20" r="8" stroke="#14b8a6" strokeWidth="1.6"/>
                    <path d="M15 46c0-9 7-14 16-14s16 5 16 14" stroke="#14b8a6" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M31 32l-6 10h12z" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="1.3" strokeLinejoin="round"/>
                    <line x1="31" y1="35" x2="31" y2="38.5" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round"/>
                    <circle cx="31" cy="40.5" r="1.2" fill="#f59e0b"/>
                  </svg>
                ),
              },
            ].map(({ label, color, borderColor, bg, icon }, i) => (
              <div key={label} style={{
                background: '#0a0c18',
                borderRight: i < 5 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '28px 12px 24px',
                gap: 16,
                position: 'relative',
                transition: 'background 0.2s',
              }}>
                <div style={{ width: 3, height: '100%', background: color, position: 'absolute', left: 0, top: 0, opacity: 0.7 }} />
                <div style={{ width: 72, height: 72, borderRadius: 12, background: bg, border: `1px solid ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {icon}
                </div>
                <p style={{ fontSize: 10, fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.8px', textAlign: 'center', lineHeight: 1.45, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── CAREER OPPORTUNITIES + WHO IS THIS PROGRAM FOR ── */}
      <section style={{ background: '#07091a', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ display: 'flex', width: '100%' }}>

          {/* LEFT: Career Opportunities */}
          <div style={{ flex: '0 0 58%', padding: '44px 40px 44px 48px', borderRight: '1px solid rgba(255,255,255,0.09)' }}>
            <div style={{ marginBottom: 14 }}>
              <span style={{ display: 'inline-block', background: 'rgba(255,102,0,0.15)', border: '1px solid rgba(255,102,0,0.45)', borderRadius: 4, padding: '4px 14px', fontSize: 10, fontWeight: 800, color: '#ff8c42', letterSpacing: '2px', textTransform: 'uppercase' }}>
                YOUR FUTURE IN IAM
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 40px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.1, marginBottom: 28 }}>
              <span style={{ color: '#fff' }}>CAREER </span>
              <span style={{ color: 'var(--orange)' }}>OPPORTUNITIES</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, overflow: 'hidden' }}>
              {[
                {
                  label: 'IAM\nENGINEER',
                  color: '#3b82f6',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(59,130,246,0.1)"/>
                      <path d="M22 6L8 12v12c0 8 5.5 14 14 16 8.5-2 14-8 14-16V12z" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.5" strokeLinejoin="round"/>
                      <circle cx="22" cy="21" r="4" stroke="#3b82f6" strokeWidth="1.3"/>
                      <path d="M15 30c0-4 3.1-6 7-6s7 2 7 6" stroke="#3b82f6" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'IDENTITY\nENGINEER',
                  color: '#22c55e',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(34,197,94,0.1)"/>
                      <rect x="8" y="14" width="28" height="18" rx="3" stroke="#22c55e" strokeWidth="1.4"/>
                      <circle cx="16" cy="23" r="4" stroke="#22c55e" strokeWidth="1.3"/>
                      <line x1="23" y1="19" x2="33" y2="19" stroke="#22c55e" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="23" y1="23" x2="33" y2="23" stroke="#22c55e" strokeWidth="1.1" strokeLinecap="round" opacity="0.6"/>
                      <line x1="23" y1="27" x2="29" y2="27" stroke="#22c55e" strokeWidth="1.1" strokeLinecap="round" opacity="0.4"/>
                    </svg>
                  ),
                },
                {
                  label: 'IDENTITY\nGOVERNANCE\nANALYST',
                  color: '#a855f7',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(168,85,247,0.1)"/>
                      <rect x="12" y="8" width="20" height="28" rx="2.5" stroke="#a855f7" strokeWidth="1.4"/>
                      <line x1="17" y1="16" x2="27" y2="16" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round"/>
                      <path d="M17 21l2 2 4-4" stroke="#a855f7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M17 27l2 2 4-4" stroke="#a855f7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M14 8h4a2 2 0 004 0h4" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'PAM\nENGINEER',
                  color: '#f97316',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(249,115,22,0.1)"/>
                      <rect x="13" y="22" width="18" height="14" rx="2.5" stroke="#f97316" strokeWidth="1.4"/>
                      <path d="M17 22v-5a5 5 0 0110 0v5" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round"/>
                      <circle cx="22" cy="29" r="2.5" fill="rgba(249,115,22,0.2)" stroke="#f97316" strokeWidth="1.2"/>
                      <line x1="22" y1="31.5" x2="22" y2="34" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
                      <path d="M8 18l4 2-4 2" stroke="#f97316" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
                      <path d="M36 18l-4 2 4 2" stroke="#f97316" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
                    </svg>
                  ),
                },
                {
                  label: 'ZERO TRUST\nCONSULTANT',
                  color: '#14b8a6',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(20,184,166,0.1)"/>
                      <path d="M22 6L8 12v11c0 8 5.5 14 14 16 8.5-2 14-8 14-16V12z" fill="rgba(20,184,166,0.08)" stroke="#14b8a6" strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M16 22l4 4 8-8" stroke="#14b8a6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'ACCESS\nMANAGEMENT\nSPECIALIST',
                  color: '#8b5cf6',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(139,92,246,0.1)"/>
                      <circle cx="16" cy="20" r="5" stroke="#8b5cf6" strokeWidth="1.3"/>
                      <circle cx="28" cy="20" r="5" stroke="#8b5cf6" strokeWidth="1.3"/>
                      <path d="M8 34c0-5 3.6-8 8-8M20 34c0-5 3.6-8 8-8M28 34c2-1.5 6-3 8-3" stroke="#8b5cf6" strokeWidth="1.3" strokeLinecap="round"/>
                      <circle cx="34" cy="16" r="4" stroke="#8b5cf6" strokeWidth="1.1" fill="rgba(139,92,246,0.1)"/>
                      <path d="M32.5 16l1 1 2-2" stroke="#8b5cf6" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'IAM\nARCHITECT',
                  color: '#38bdf8',
                  icon: (
                    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                      <rect width="44" height="44" rx="8" fill="rgba(56,189,248,0.1)"/>
                      <rect x="8" y="26" width="10" height="12" rx="1.5" stroke="#38bdf8" strokeWidth="1.3"/>
                      <rect x="17" y="20" width="10" height="18" rx="1.5" stroke="#38bdf8" strokeWidth="1.3"/>
                      <rect x="26" y="14" width="10" height="24" rx="1.5" stroke="#38bdf8" strokeWidth="1.3"/>
                      <line x1="10" y1="30" x2="14" y2="30" stroke="#38bdf8" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
                      <line x1="19" y1="24" x2="23" y2="24" stroke="#38bdf8" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
                      <line x1="28" y1="18" x2="32" y2="18" stroke="#38bdf8" strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
                    </svg>
                  ),
                },
              ].map(({ label, color, icon }, i) => (
                <div key={label} style={{
                  background: '#0a0c18',
                  borderRight: i < 6 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  padding: '20px 8px 18px',
                  gap: 12,
                }}>
                  <div style={{ width: 52, height: 52, borderRadius: 10, background: `${color}14`, border: `1px solid ${color}45`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {icon}
                  </div>
                  <p style={{ fontSize: 9, fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.6px', textAlign: 'center', lineHeight: 1.45, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Who Is This Program For */}
          <div style={{ flex: 1, padding: '44px 48px 44px 40px', background: '#080b18' }}>
            <div style={{ marginBottom: 14 }}>
              <span style={{ display: 'inline-block', background: 'rgba(56,189,248,0.12)', border: '1px solid rgba(56,189,248,0.4)', borderRadius: 4, padding: '4px 14px', fontSize: 10, fontWeight: 800, color: '#38bdf8', letterSpacing: '2px', textTransform: 'uppercase' }}>
                DESIGNED FOR
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(20px, 2.4vw, 36px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.1, marginBottom: 28 }}>
              <span style={{ color: '#fff' }}>WHO IS THIS </span>
              <span style={{ color: '#38bdf8' }}>PROGRAM FOR?</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {[
                {
                  label: 'SYSTEM\nADMINISTRATORS',
                  desc: 'Manage identities, access and infrastructure.',
                  color: '#3b82f6',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <rect x="3" y="5" width="30" height="20" rx="2.5" stroke="#3b82f6" strokeWidth="1.4"/>
                      <line x1="13" y1="25" x2="13" y2="31" stroke="#3b82f6" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="23" y1="25" x2="23" y2="31" stroke="#3b82f6" strokeWidth="1.3" strokeLinecap="round"/>
                      <line x1="9" y1="31" x2="27" y2="31" stroke="#3b82f6" strokeWidth="1.3" strokeLinecap="round"/>
                      <circle cx="18" cy="15" r="4" stroke="#3b82f6" strokeWidth="1.2"/>
                      <path d="M12 22c0-3.3 2.7-5 6-5s6 1.7 6 5" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'CYBERSECURITY\nPROFESSIONALS',
                  desc: 'Strengthen security with identity-centric strategies.',
                  color: '#22c55e',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <path d="M18 3L4 9v12c0 8 6 13 14 15 8-2 14-7 14-15V9z" fill="rgba(34,197,94,0.08)" stroke="#22c55e" strokeWidth="1.4" strokeLinejoin="round"/>
                      <rect x="13" y="16" width="10" height="9" rx="1.5" stroke="#22c55e" strokeWidth="1.2"/>
                      <path d="M15 16v-2.5a3 3 0 016 0V16" stroke="#22c55e" strokeWidth="1.2" strokeLinecap="round"/>
                      <circle cx="18" cy="20.5" r="1.5" fill="#22c55e"/>
                    </svg>
                  ),
                },
                {
                  label: 'GRC &\nCOMPLIANCE TEAMS',
                  desc: 'Ensure access governance and regulatory alignment.',
                  color: '#a855f7',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <rect x="8" y="4" width="20" height="28" rx="2.5" stroke="#a855f7" strokeWidth="1.4"/>
                      <path d="M14 4h2a2 2 0 004 0h2" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round"/>
                      <line x1="12" y1="13" x2="24" y2="13" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round"/>
                      <path d="M12 18l2.5 2.5 5-5" stroke="#a855f7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 24l2.5 2.5 5-5" stroke="#a855f7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: 'CLOUD &\nDEVOPS ENGINEERS',
                  desc: 'Secure identities across cloud and hybrid environments.',
                  color: '#f97316',
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                      <path d="M8 24a6 6 0 010-12 6 6 0 0110.5-2A7 7 0 0128 24H8z" fill="rgba(249,115,22,0.08)" stroke="#f97316" strokeWidth="1.4" strokeLinejoin="round"/>
                      <path d="M14 28v-6M18 28v-4M22 28v-6" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
                      <path d="M11 28h14" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                },
              ].map(({ label, desc, color, icon }) => (
                <div key={label} style={{
                  background: '#0a0c18',
                  border: `1px solid ${color}30`,
                  borderRadius: 10,
                  padding: '16px 14px',
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                }}>
                  <div style={{ width: 46, height: 46, borderRadius: 10, background: `${color}12`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {icon}
                  </div>
                  <div>
                    <p style={{ fontSize: 10, fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.6px', lineHeight: 1.4, marginBottom: 6, whiteSpace: 'pre-line' }}>{label}</p>
                    <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', lineHeight: 1.55, margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ background: 'linear-gradient(90deg, #05080f 0%, #070d1e 40%, #060c1a 100%)', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'stretch', minHeight: 130 }}>

          {/* Left: Shield image placeholder */}
          <div style={{ width: 170, flexShrink: 0, background: 'linear-gradient(135deg, rgba(0,60,180,0.18) 0%, rgba(0,100,255,0.08) 100%)', borderRight: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Glow ring */}
            <div style={{ position: 'absolute', width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
            {/* Placeholder for user's shield image */}
            <img src="/assets/Images/iam-cta-shield.png" alt="" style={{ width: 110, height: 110, objectFit: 'contain', position: 'relative', zIndex: 1 }} onError={e => { e.target.style.display = 'none'; }} />
          </div>

          {/* Center-left: Badge + Heading */}
          <div style={{ padding: '22px 36px 22px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '1px solid rgba(255,255,255,0.07)', flexShrink: 0 }}>
            <p style={{ fontSize: 9.5, fontWeight: 800, color: '#ff8c42', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
              THE FUTURE IS IDENTITY-FIRST
            </p>
            <h2 style={{ fontSize: 'clamp(18px, 2vw, 26px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.2, margin: 0 }}>
              <span style={{ color: '#fff' }}>SECURE </span><span style={{ color: 'var(--orange)' }}>IDENTITIES.</span><br />
              <span style={{ color: '#fff' }}>CONTROL </span><span style={{ color: 'var(--orange)' }}>ACCESS.</span><br />
              <span style={{ color: '#fff' }}>ENABLE </span><span style={{ color: 'var(--orange)' }}>TRUST.</span>
            </h2>
          </div>

          {/* Center: 4 Feature Icons */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 16px', borderRight: '1px solid rgba(255,255,255,0.07)' }}>
            {[
              {
                label: 'LIVE INSTRUCTOR\nLED TRAINING',
                color: '#f97316',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="2" y="4" width="22" height="16" rx="2" stroke="#f97316" strokeWidth="1.4"/>
                    <line x1="8" y1="20" x2="8" y2="26" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
                    <line x1="16" y1="20" x2="16" y2="26" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
                    <line x1="5" y1="26" x2="19" y2="26" stroke="#f97316" strokeWidth="1.3" strokeLinecap="round"/>
                    <circle cx="26" cy="10" r="5" stroke="#f97316" strokeWidth="1.2"/>
                    <path d="M24.5 10l1 1 2-2" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
              {
                label: 'LIVE DATA &\nREAL ENVIRONMENT',
                color: '#22c55e',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <ellipse cx="16" cy="7" rx="9" ry="4" stroke="#22c55e" strokeWidth="1.3"/>
                    <path d="M7 7v8c0 2.2 4 4 9 4s9-1.8 9-4V7" stroke="#22c55e" strokeWidth="1.3"/>
                    <path d="M7 15v8c0 2.2 4 4 9 4s9-1.8 9-4v-8" stroke="#22c55e" strokeWidth="1.3"/>
                    <path d="M7 11c0 2.2 4 4 9 4s9-1.8 9-4" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 1.5"/>
                    <path d="M7 19c0 2.2 4 4 9 4s9-1.8 9-4" stroke="#22c55e" strokeWidth="1" strokeDasharray="2 1.5"/>
                  </svg>
                ),
              },
              {
                label: 'HANDS-ON\nLABS',
                color: '#f59e0b',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M11 4v10l-6 12h18L17 14V4" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="11" y1="4" x2="17" y2="4" stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round"/>
                    <path d="M9 22h12" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round"/>
                    <circle cx="16" cy="19" r="2" fill="rgba(245,158,11,0.3)" stroke="#f59e0b" strokeWidth="1"/>
                  </svg>
                ),
              },
              {
                label: 'INDUSTRY-RECOGNISED\nEXPERTISE',
                color: '#f97316',
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="4" y="4" width="24" height="18" rx="2" stroke="#f97316" strokeWidth="1.3"/>
                    <line x1="4" y1="10" x2="28" y2="10" stroke="#f97316" strokeWidth="1" strokeDasharray="2 2"/>
                    <circle cx="16" cy="21" r="7" fill="#07091a" stroke="#f97316" strokeWidth="1.3"/>
                    <path d="M13 21l2 2 4-4" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 28l4-2 4 2" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
            ].map(({ label, color, icon }, i) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '0 22px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: `${color}12`, border: `1px solid ${color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {icon}
                </div>
                <p style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.7px', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.4, margin: 0, whiteSpace: 'pre-line' }}>{label}</p>
              </div>
            ))}
          </div>

          {/* Right: CTA Button + Tagline */}
          <div style={{ padding: '22px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, flexShrink: 0 }}>
            <a href="#register" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--orange)',
              color: '#fff',
              fontWeight: 900,
              fontSize: 13,
              padding: '13px 26px',
              borderRadius: 6,
              textDecoration: 'none',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}>
              REGISTER INTEREST <ArrowRight size={14} />
            </a>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textAlign: 'center', lineHeight: 1.55, margin: 0 }}>
              Take control of identity.<br />Build a <span style={{ color: 'var(--orange)' }}>secure</span> future.
            </p>
          </div>

        </div>
      </section>

      <style>{`
        @keyframes iamHeroLineIn {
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
        .iam-hero-line {
          display: inline-block;
          opacity: 0;
          animation: iamHeroLineIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
      {/* ── CONTACT FORM ── */}
      <section className="iam-section-pad" style={{ background: 'var(--bg-card)', padding: '88px 0' }} id="register">
        <div className="container-xl">
          <RevealSection>
            <div className="row g-5 align-items-center justify-content-center">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Register Your Interest</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 46px)', fontWeight: 900, marginBottom: 16, color: '#fff' }}>
                  Start Your IAM <span style={{ color: 'var(--orange)' }}>Career Today.</span>
                </h2>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 28 }}>
                  Seats are limited. Submit your interest and our team will reach out with cohort dates and full program details.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {[
                    { Icon: Shield,    text: 'Hands-On IAM Training' },
                    { Icon: Lock,      text: 'Enterprise Identity Solutions' },
                    { Icon: Award,     text: 'IAM Certification' },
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
                  <GlobalContactForm isEmbedded={true} />
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

    </div>
  );
}
