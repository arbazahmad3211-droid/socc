import { Link } from 'react-router-dom';
import { GraduationCap, Monitor, Briefcase, Rocket, TrendingUp, Shield, Globe, ArrowRight } from 'lucide-react';

const features = [
  { Icon: GraduationCap, label: 'Expert-Led Training' },
  { Icon: Monitor,       label: 'Hands-on Learning' },
  { Icon: Briefcase,     label: 'Industry Exposure' },
  { Icon: Rocket,        label: 'Career Transformation' },
];

const promises = [
  { Icon: Rocket,     title: 'Future-Ready Careers',     desc: 'Launch into in-demand AI & cybersecurity roles.' },
  { Icon: TrendingUp, title: 'High Salary Potential',    desc: 'Unlock high paying opportunities globally.' },
  { Icon: Shield,     title: 'Future-Proof Your Career', desc: 'Build skills that stay relevant in the AI era.' },
  { Icon: Globe,      title: 'Learn. Apply. Lead.',      desc: 'Practical learning that creates real impact.' },
];

const avatarColors   = ['#c0392b', '#16a085', '#8e44ad', '#2980b9'];
const avatarInitials = ['AK', 'SM', 'RJ', 'LP'];

export default function HeroSection() {
  return (
    <section style={{
      minHeight: '92vh',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      backgroundImage: `url('/assets/Images/hero-bg.png')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      backgroundRepeat: 'no-repeat',
    }}>

      {/* ── Overlay ── */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to right, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.94) 35%, rgba(0,0,0,0.82) 60%, rgba(0,0,0,0.72) 100%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} />

      {/* ── Vertical CAREER TRANSFORMATION tab ── */}
      <div className="hero-vertical-tab" style={{
        position: 'absolute',
        right: 0,
        top: '50%',
        transform: 'translateY(-50%) rotate(180deg)',
        background: 'var(--orange)',
        writingMode: 'vertical-rl',
        padding: '22px 9px',
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: '2.5px',
        color: '#fff',
        textTransform: 'uppercase',
        zIndex: 20,
        userSelect: 'none',
      }}>
        CAREER TRANSFORMATION
      </div>

      {/* ── Content wrapper — full width, no maxWidth, matches SOC+DFIR ── */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 0,
      }} className="hero-inner">

        {/* ── LEFT: Heading + content ── */}
        <div className="hero-left" style={{ flex: '0 0 52%', minWidth: 0, padding: '40px 40px 40px 90px' }}>

          <h1 style={{
            fontSize: 'clamp(32px, 4.2vw, 58px)',
            fontWeight: 900,
            lineHeight: 0.95,
            textTransform: 'uppercase',
            letterSpacing: '-0.5px',
            color: '#fff',
            marginBottom: 20,
          }}>
            <span className="hero-line" style={{ animationDelay: '0ms' }}>LAND IN YOUR</span><br />
            <span className="hero-line hero-line-orange" style={{ animationDelay: '130ms' }}>HIGH PAYING</span><br />
            <span className="hero-line hero-nowrap" style={{ animationDelay: '260ms' }}>AI &amp; CYBERSECURITY</span><br />
            <span className="hero-line" style={{ animationDelay: '390ms' }}>JOB</span><br />
            <span className="hero-line" style={{ animationDelay: '520ms' }}>IN NEXT <span style={{ color: 'var(--orange)' }}>6 MONTHS</span></span>
          </h1>

          <p className="hero-line" style={{ animationDelay: '590ms', fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65, marginBottom: 4 }}>
            Enterprise-Focused Training. Real-World Skills. Industry Exposure.
          </p>
          <p className="hero-line" style={{ animationDelay: '640ms', fontSize: 15, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65, marginBottom: 28 }}>
            We don't just teach. We{' '}
            <span style={{ color: 'var(--orange)', fontWeight: 700 }}>transform careers.</span>
          </p>

          {/* Feature pills */}
          <div className="hero-line" style={{ animationDelay: '700ms', display: 'flex', flexWrap: 'wrap', gap: '10px 24px', marginBottom: 32 }}>
            {features.map(({ Icon, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 30, height: 30,
                  background: 'rgba(255,102,0,0.15)',
                  border: '1px solid rgba(255,102,0,0.35)',
                  borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--orange)',
                  flexShrink: 0,
                }}>
                  <Icon size={13} strokeWidth={2} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* CTA + Social proof */}
          <div className="hero-line" style={{ animationDelay: '770ms', display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
            <Link
              to="/soc-dfir"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '15px 34px',
                background: 'var(--orange)',
                color: '#fff',
                fontWeight: 800,
                fontSize: 14,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                borderRadius: 6,
                textDecoration: 'none',
                flexShrink: 0,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ff8c00';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(255,102,0,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--orange)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              EXPLORE COURSES <ArrowRight size={16} />
            </Link>

            {/* Social proof */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ display: 'flex' }}>
                {avatarInitials.map((av, i) => (
                  <div key={i} style={{
                    width: 34, height: 34,
                    borderRadius: '50%',
                    background: avatarColors[i],
                    border: '2px solid #000',
                    marginLeft: i > 0 ? -10 : 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, fontWeight: 800, color: '#fff',
                    zIndex: 4 - i,
                    position: 'relative',
                  }}>
                    {av}
                  </div>
                ))}
              </div>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', fontWeight: 500, lineHeight: 1.4, maxWidth: 180 }}>
                20,000+ Professionals Transformed Globally
              </span>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Promise panel ── */}
        <div className="hero-right" style={{ flex: '0 0 auto', maxWidth: 450, width: '100%', padding: '0 40px 0 20px', alignSelf: 'flex-start', marginTop: 80 }}>
          <div style={{
            position: 'relative',
            background: 'rgba(0,0,0,0.55)',
            border: '1px solid rgba(255,102,0,0.12)',
            borderRadius: 8,
            padding: '24px 20px',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }}>
            {/* Corner brackets */}
            <div style={{ position:'absolute', top:0, left:0,   width:18, height:18, borderTop:'2px solid var(--orange)', borderLeft:'2px solid var(--orange)',   borderTopLeftRadius:8  }} />
            <div style={{ position:'absolute', top:0, right:0,  width:18, height:18, borderTop:'2px solid var(--orange)', borderRight:'2px solid var(--orange)',  borderTopRightRadius:8 }} />
            <div style={{ position:'absolute', bottom:0, left:0,  width:18, height:18, borderBottom:'2px solid var(--orange)', borderLeft:'2px solid var(--orange)',  borderBottomLeftRadius:8  }} />
            <div style={{ position:'absolute', bottom:0, right:0, width:18, height:18, borderBottom:'2px solid var(--orange)', borderRight:'2px solid var(--orange)', borderBottomRightRadius:8 }} />
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 26, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>
                YOUR FUTURE.
              </p>
              <p style={{ fontSize: 26, fontWeight: 900, color: 'var(--orange)', lineHeight: 1.2 }}>
                OUR PROMISE.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {promises.map(({ Icon, title, desc }, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 40, height: 40,
                    background: 'rgba(255,102,0,0.18)',
                    border: '1px solid rgba(255,102,0,0.3)',
                    borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--orange)',
                    flexShrink: 0,
                  }}>
                    <Icon size={18} strokeWidth={1.8} />
                  </div>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 3 }}>{title}</p>
                    <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.55 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* ── Styles ── */}
      <style>{`
        @keyframes heroLineIn {
          from { opacity: 0; transform: translateY(36px); filter: blur(6px); }
          to   { opacity: 1; transform: translateY(0);    filter: blur(0px); }
        }
        .hero-line {
          display: inline-block;
          opacity: 0;
          animation: heroLineIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .hero-line-orange { color: var(--orange); }
        .hero-nowrap { white-space: nowrap; }

        /* ── Tablet (768px–1023px) ── */
        @media (min-width: 768px) and (max-width: 1023px) {
          .hero-inner {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .hero-left {
            flex: none !important;
            width: 100% !important;
            padding: 50px 40px 36px 48px !important;
          }
          .hero-right {
            flex: none !important;
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 40px 40px 40px !important;
            margin-top: 0 !important;
          }
          .hero-vertical-tab {
            display: none;
          }
        }

        /* ── Mobile (<768px) ── */
        @media (max-width: 767px) {
          .hero-inner {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .hero-left {
            flex: none !important;
            width: 100% !important;
            padding: 60px 20px 32px 20px !important;
          }
          .hero-right {
            flex: none !important;
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 20px 40px 20px !important;
            margin-top: 0 !important;
          }
          .hero-nowrap {
            white-space: normal !important;
          }
          .hero-vertical-tab {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
