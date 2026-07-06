import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';

const courses = [
  {
    color: '#2196F3',
    bg: 'rgba(33,150,243,0.12)',
    border: 'rgba(33,150,243,0.3)',
    iconPath: '/assets/Images/soc-dfir-icon.png',
    titleLines: ['SOC + DFIR', 'SPECIALIST'],
    subtitle: 'Detect. Investigate. Respond.',
    desc: 'Monitor, detect and respond to cyber threats and investigate incidents in a real SOC environment.',
    bullets: ['Security Monitoring & SIEM', 'Threat Hunting', 'Incident Response', 'Digital Forensics', 'Malware Analysis'],
    path: '/soc-dfir',
  },
  {
    color: '#00BCD4',
    bg: 'rgba(0,188,212,0.12)',
    border: 'rgba(0,188,212,0.3)',
    iconPath: '/assets/Images/iam-icon.png',
    titleLines: ['IAM', 'SPECIALIST'],
    subtitle: 'Secure Identities. Control Access.',
    desc: "Learn identity and access management to protect your organization's most critical assets.",
    bullets: ['Microsoft Entra ID', 'Active Directory', 'SSO & MFA', 'Identity Governance', 'PAM & Access Review'],
    path: '/iam',
  },
  {
    color: '#9C27B0',
    bg: 'rgba(156,39,176,0.12)',
    border: 'rgba(156,39,176,0.3)',
    iconPath: '/assets/Images/aigp-icon.png',
    titleLines: ['AIGP', 'PROFESSIONAL'],
    subtitle: 'Lead Responsible AI Adoption.',
    desc: 'Master AI governance frameworks and lead responsible, ethical and compliant AI initiatives.',
    bullets: ['AIGP Certification Prep', 'AI Governance Frameworks', 'AI Risk Management', 'NIST AI RMF', 'ISO 42001'],
    path: '/modules/ai-risk-governance',
  },
  {
    color: '#FF6600',
    bg: 'rgba(255,102,0,0.12)',
    border: 'rgba(255,102,0,0.4)',
    iconPath: '/assets/Images/ai-evaluation-icon.png',
    titleLines: ['AI EVALUATION', '& QUALITY SPECIALIST'],
    subtitle: 'Evaluate AI Systems for Risk, Safety & Quality.',
    desc: 'Assess, test and validate AI models to ensure fairness, reliability and responsible performance.',
    bullets: ['AI Risk Assessment', 'AI Quality Assurance', 'Model Evaluation & Testing', 'Bias & Fairness Analysis', 'AI Safety & Validation'],
    path: '/caep',
    featured: true,
  },
  {
    color: '#1565C0',
    bg: 'rgba(21,101,192,0.12)',
    border: 'rgba(21,101,192,0.3)',
    iconPath: '/assets/Images/ai-security-icon.png',
    titleLines: ['AI SECURITY', 'SPECIALIST'],
    subtitle: 'Secure AI Systems. Protect the Future.',
    desc: 'Secure AI systems, data and models across the development lifecycle with modern security practices.',
    bullets: ['AI Security Fundamentals', 'LLM Security', 'Prompt Injection Defense', 'Secure AI Architecture', 'AI Threat Modeling'],
    path: '/ai-security',
  },
];


const stats = [
  { iconPath: '/assets/Images/expert-instructors-icon.png', label: 'Expert Instructors', desc: 'Learn from industry practitioners and cybersecurity experts.' },
  { iconPath: '/assets/Images/industry-recognized-icon.png', label: 'Industry Recognized', desc: 'Gain skills that employers value and trust.' },
  { iconPath: '/assets/Images/job-ready-skills-icon.png', label: 'Job-Ready Skills', desc: 'Practical training aligned with real-world job requirements.' },
  { iconPath: '/assets/Images/career-support-icon.png', label: 'Career Support', desc: 'Get guidance for resumes, interviews and career growth.' },
  { iconPath: '/assets/Images/flexible-learning-icon.png', label: 'Flexible Learning', desc: 'Weekend classes and online learning options.' },
];

export default function TrainingPrograms() {
  return (
    <section className="tp-section-pad" style={{ background: '#0d1526' }}>

      {/* ── HEADER ── */}
      <div className="tp-header-container" style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 5%',
        background: `linear-gradient(to right, rgba(13, 21, 38, 0.25) 0%, rgba(13, 21, 38, 0.85) 50%, #0d1526 70%), url('/assets/Images/training-bg.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'left center',
        backgroundRepeat: 'no-repeat',
        minHeight: 450,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {/* Dark overlay so text is readable */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(13,21,38,0.3)',
          zIndex: 1,
          pointerEvents: 'none',
        }} />

        {/* CENTER: Heading content */}
        <div className="tp-header-center" style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 700,
          margin: '0 auto',
          textAlign: 'center',
        }}>
          <p style={{
            fontSize: 14, fontWeight: 800, letterSpacing: '3px',
            textTransform: 'uppercase', color: 'var(--orange)', marginBottom: 14,
          }}>
            OUR TRAINING PROGRAMS
          </p>

          <h2 style={{
            fontSize: 'clamp(30px, 3.6vw, 50px)',
            fontWeight: 900, color: '#fff', lineHeight: 1.2, marginBottom: 14,
            whiteSpace: 'nowrap',
          }}>
            Master In-Demand<br />
            Cybersecurity &amp; AI Skills
          </h2>

          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, marginBottom: 32, marginInline: 'auto', maxWidth: 620 }}>
            Expert-led, hands-on training in a real SOC environment to help<br />
            you build the skills employers are looking for.
          </p>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, textAlign: 'left', maxWidth: 680, margin: '0 auto' }}>
            <div style={{
              width: 72, height: 72, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <img src="/assets/Images/right-path-icon.png" alt="Your Future. Our Expertise. The Right Path." style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div>
              <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--orange)', marginBottom: 6, lineHeight: 1.3 }}>
                Your Future. Our Expertise. The Right Path.
              </p>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.65 }}>
                Tell us about your background and goals — our experts will recommend the ideal learning path to accelerate your career.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: Illustration */}
        <div className="tp-header-right-abs">
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <img
              src="/assets/Images/training-hero-illustration.png"
              alt="Cybersecurity Illustration"
              style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #0d1526 0%, rgba(13,21,38,0.85) 20%, transparent 50%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to left,  #0d1526 0%, rgba(13,21,38,0.85) 20%, transparent 50%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, #0d1526 0%, rgba(13,21,38,0.7) 15%, transparent 40%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,    #0d1526 0%, rgba(13,21,38,0.7) 15%, transparent 40%)', pointerEvents: 'none' }} />
          </div>
        </div>
      </div>

      {/* ── 5 COURSE CARDS ── */}
      <div style={{ padding: '40px 5% 0' }}>
        <div className="tp-cards-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 16,
        }}>
          {courses.map((course, i) => (
            <div key={i} style={{
              background: 'rgba(13,21,38,0.95)',
              border: `1px solid ${course.featured ? course.border : 'rgba(255,255,255,0.07)'}`,
              borderRadius: 12,
              padding: '24px 18px',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.border = `1px solid ${course.color}`;
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = `0 12px 40px ${course.color}22`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.border = `1px solid ${course.featured ? course.border : 'rgba(255,255,255,0.07)'}`;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Icon — custom image */}
              <div style={{
                width: 100, height: 100,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 16,
                flexShrink: 0,
              }}>
                <img
                  src={course.iconPath}
                  alt={course.titleLines.join(' ')}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: 14, fontWeight: 900, color: '#fff',
                textTransform: 'uppercase', lineHeight: 1.25,
                letterSpacing: '0.3px', marginBottom: 6,
              }}>
                {course.titleLines.map((line, j) => (
                  <span key={j}>{line}{j < course.titleLines.length - 1 && <br />}</span>
                ))}
              </h3>

              {/* Colored subtitle */}
              <p style={{
                fontSize: 11, fontWeight: 700, color: course.color,
                lineHeight: 1.45, marginBottom: 12,
              }}>
                {course.subtitle}
              </p>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 12 }} />

              {/* Description */}
              <p style={{
                fontSize: 12, color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.6, marginBottom: 16, flexGrow: 1,
              }}>
                {course.desc}
              </p>

              {/* Bullet list */}
              <ul style={{ marginBottom: 20, padding: 0, listStyle: 'none' }}>
                {course.bullets.map((b, j) => (
                  <li key={j} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 7,
                    fontSize: 12, color: 'rgba(255,255,255,0.7)',
                    paddingBottom: 7, lineHeight: 1.4,
                  }}>
                    <CheckCircle
                      size={13}
                      strokeWidth={2.5}
                      style={{ color: course.color, flexShrink: 0, marginTop: 1 }}
                    />
                    {b}
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <Link
                to={course.path}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  padding: '10px 12px',
                  background: 'transparent',
                  border: `1px solid ${course.color}`,
                  borderRadius: 6,
                  color: course.color,
                  fontSize: 12, fontWeight: 700,
                  textDecoration: 'none',
                  letterSpacing: '0.5px',
                  transition: 'all 0.2s ease',
                  marginTop: 'auto',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = course.color;
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = course.color;
                }}
              >
                View Course Details <ArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS BAR ── */}
      <div className="tp-stats-bar" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(13,21,38,0.6)',
      }}>
        {stats.map(({ iconPath, label, desc }, i) => (
          <div key={i} className="tp-stat-item" style={{
            display: 'flex', flexDirection: 'row', alignItems: 'center',
            gap: 14,
            padding: '28px 20px',
            minWidth: 0,
            borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
          }}>
            {/* Custom Image Icon */}
            <div className="tp-stat-icon" style={{
              width: i === 0 ? 64 : 120, height: i === 0 ? 64 : 120, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <img
                src={iconPath}
                alt={label}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            {/* Text */}
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginBottom: 5, lineHeight: 1.3 }}>{label}</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Responsive ── */}
      <style>{`
        .tp-header-right-abs {
          position: absolute;
          right: 0;
          top: 0;
          bottom: 0;
          width: 40%;
          max-width: 520px;
          min-width: 300px;
          z-index: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        @media (max-width: 1023px) {
          .tp-header-right-abs {
            display: none !important;
          }
          .tp-header-container {
            background: linear-gradient(to bottom, rgba(13, 21, 38, 0.4) 0%, rgba(13, 21, 38, 0.9) 60%, #0d1526 95%), url('/assets/Images/training-bg.png') !important;
            background-position: center top !important;
            padding: 60px 20px !important;
          }
        }

        @media (max-width: 1100px) {
          .tp-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .tp-stats { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 700px) {
          .tp-grid { grid-template-columns: repeat(1, 1fr) !important; }
          .tp-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 1199px) {
          .tp-cards-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .tp-stats-bar  { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 1023px) {
          .tp-cards-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .tp-stats-bar  { grid-template-columns: repeat(2, 1fr) !important; }
          .tp-section-pad { padding: 60px 0 !important; }
          .tp-stat-icon  { width: 80px !important; height: 80px !important; }
        }
        @media (max-width: 767px) {
          .tp-cards-grid { grid-template-columns: 1fr !important; }
          .tp-stats-bar  { grid-template-columns: repeat(2, 1fr) !important; }
          .tp-section-pad { padding: 44px 0 !important; }
          .tp-stat-item  { padding: 18px 12px !important; gap: 10px !important; }
          .tp-stat-icon  { width: 56px !important; height: 56px !important; }
        }
        @media (max-width: 480px) {
          .tp-stats-bar  { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
