import { Link } from 'react-router-dom';
import { Shield, Lock, Scale, FlaskConical, ShieldCheck, ArrowRight, Globe } from 'lucide-react';

/* Inline SVG brand icons – lucide-react no longer ships brand logos */
const LinkedinIcon = ({ size = 24, strokeWidth, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const TwitterIcon = ({ size = 24, strokeWidth, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const YoutubeIcon = ({ size = 24, strokeWidth, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth || 2} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>
  </svg>
);

const courses = [
  { label: 'SOC + DFIR Specialist',               path: '/soc-dfir',   Icon: Shield },
  { label: 'IAM Specialist',                      path: '/iam',         Icon: Lock },
  { label: 'AI Governance & Risk Specialist',     path: '/modules/ai-risk-governance',        Icon: Scale },
  { label: 'Certified AI Evaluation Professional', path: '/caep',       Icon: FlaskConical },
  { label: 'AI Security Specialist',              path: '/ai-security', Icon: ShieldCheck },
];

const socials = [
  { Icon: LinkedinIcon, label: 'LinkedIn' },
  { Icon: TwitterIcon,  label: 'Twitter' },
  { Icon: YoutubeIcon,  label: 'YouTube' },
  { Icon: Globe,        label: 'Website' },
];

export default function Footer() {
  return (
    <footer className="gs-footer">
      <div className="container-xl" style={{ paddingTop: 64, paddingBottom: 40 }}>
        <div className="row g-5 mb-5">

          {/* Brand */}
          <div className="col-12 col-md-4">
            <Link to="/" style={{ textDecoration: 'none', lineHeight: 1, display: 'inline-block', marginBottom: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <img src="/assets/Images/gs4.png" alt="GlobalSOC Academy" style={{ height: 28, width: 'auto', display: 'block' }} />
                <span style={{ fontSize: 9, fontWeight: 800, color: 'var(--orange)', letterSpacing: '5px', textTransform: 'uppercase', marginTop: 4, paddingLeft: 2 }}>
                  A C A D E M Y
                </span>
              </div>
            </Link>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
              Master in-demand AI & Cybersecurity skills through expert-led, hands-on training inside a real Security Operations Centre.
            </p>
            <div className="d-flex gap-2 flex-wrap mb-4">
              <span className="badge-pill" style={{ fontSize: 11 }}>
                <Shield size={11} /> Enterprise Training
              </span>
              <span className="badge-pill" style={{ fontSize: 11 }}>
                <ShieldCheck size={11} /> Real SOC
              </span>
            </div>
            {/* Socials */}
            <div className="d-flex gap-2">
              {socials.map(s => (
                <div key={s.label} className="icon-wrap icon-sm hover-float" style={{ cursor: 'pointer' }} title={s.label}>
                  <s.Icon size={15} strokeWidth={1.8} />
                </div>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div className="col-6 col-md-2">
            <h6 style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
              Courses
            </h6>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {courses.map(c => (
                <li key={c.path}>
                  <Link to={c.path} style={{ fontSize: 13, color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: 6 }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--orange)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    <c.Icon size={12} strokeWidth={1.8} style={{ flexShrink: 0, color: 'var(--orange)' }} />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-6 col-md-2">
            <h6 style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
              Company
            </h6>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['About Us', 'Why GlobalSOC', 'Success Stories', 'Career Paths', 'Resources'].map(item => (
                <li key={item}>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer', transition: 'color 0.2s', display: 'block' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--orange)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA box */}
          <div className="col-12 col-md-4">
            <div className="highlight-box">
              <div className="section-label mb-3">Start Your Journey</div>
              <h5 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10, color: '#fff' }}>
                Land in Your High-Paying AI & Cybersecurity Job
              </h5>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                Enterprise-focused training. Real-world skills. Industry exposure.
              </p>
              <a href="#register" className="btn-orange" style={{ width: '100%', justifyContent: 'center' }}>
                Register Interest <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>

        <div className="glow-line mb-4" />

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} GlobalSOC Academy. All rights reserved.
          </p>
          <div className="d-flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Contact Us'].map(item => (
              <span key={item} style={{ fontSize: 13, color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--orange)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >{item}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
