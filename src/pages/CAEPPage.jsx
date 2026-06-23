import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import {
  FlaskConical, Target, Scale, Shield, Activity, Factory, CheckSquare,
  MessageSquare, Bot, Cpu, BarChart3, Database, Workflow, Play, Server,
  ArrowRight, CheckCircle, Home, ChevronRight as Breadcrumb,
  Code2, TestTube, Layers, Users, Briefcase, Award,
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

const skills = [
  { Icon: Target,      label: 'ACCURACY TESTING',       anim: 'anim-pulse' },
  { Icon: Scale,       label: 'BIAS DETECTION',          anim: 'anim-float' },
  { Icon: Shield,      label: 'SAFETY VALIDATION',       anim: 'anim-glow' },
  { Icon: Activity,    label: 'PERFORMANCE EVALUATION',  anim: 'anim-bounce' },
  { Icon: Factory,     label: 'PRODUCTION MONITORING',   anim: 'anim-spin' },
  { Icon: CheckSquare, label: 'COMPLIANCE ASSURANCE',    anim: 'anim-float' },
];

const modules = [
  { num: '01', Icon: Layers,    title: 'AI Foundations for Evaluators',      week: 'Week 1',  desc: 'Core concepts, models & evaluation mindset' },
  { num: '02', Icon: BarChart3, title: 'The Science of Evaluation',           week: 'Week 2',  desc: 'Metrics, statistics & evaluation principles' },
  { num: '03', Icon: MessageSquare, title: 'Prompt, Output & Safety Testing', week: 'Week 3',  desc: 'Test prompts, outputs & safety guardrails' },
  { num: '04', Icon: TestTube,  title: 'Modern Evaluation Methods',           week: 'Week 4',  desc: 'Advanced techniques & best practices' },
  { num: '05', Icon: Database,  title: 'RAG Evaluation Engineering',          week: 'Week 5',  desc: 'Evaluate retrieval systems effectively' },
  { num: '06', Icon: Bot,       title: 'Agentic AI & MCP Evaluation',         week: 'Week 6',  desc: 'Evaluate agents, tools & MCP protocols' },
  { num: '07', Icon: Play,      title: 'Playwright & UI Evaluation',          week: 'Week 7',  desc: 'Test AI-powered interfaces & UX' },
  { num: '08', Icon: Database,  title: 'Benchmark Dataset Engineering',       week: 'Week 8',  desc: 'Create, curate & manage high-quality datasets' },
  { num: '09', Icon: Workflow,  title: 'Eval Pipelines & CI/CD for AI',       week: 'Week 8+', desc: 'Automate evaluation in CI/CD pipelines' },
  { num: '10', Icon: Server,    title: 'Production Eval Ops & Capstone',      week: 'Week 8+', desc: 'Production operations & final capstone project' },
];

const evalActions = [
  { Icon: MessageSquare, label: 'Hallucination Testing' },
  { Icon: Scale,         label: 'Bias & Fairness Assessment' },
  { Icon: Database,      label: 'RAG Evaluation' },
  { Icon: Bot,           label: 'Agent Reliability Testing' },
  { Icon: Shield,        label: 'Safety & Guardrail Evaluation' },
  { Icon: Activity,      label: 'Performance Monitoring' },
  { Icon: CheckSquare,   label: 'Compliance Assurance' },
];

const realPromise = [
  { Icon: Cpu,      label: 'Real Models',      desc: 'Work with leading open & foundation models', anim: 'anim-pulse' },
  { Icon: Database, label: 'Real Datasets',    desc: 'Evaluate with industry benchmark & custom datasets', anim: 'anim-float' },
  { Icon: BarChart3,label: 'Real Benchmarks',  desc: 'Use trusted benchmarks like HELM, GAIA, SWE-Bench & more', anim: 'anim-bounce' },
  { Icon: Activity, label: 'Real Results',     desc: 'Analyze, interpret and communicate with confidence', anim: 'anim-glow' },
];

const careers = [
  { Icon: FlaskConical, label: 'AI Evaluation Engineer' },
  { Icon: Target,       label: 'AI Quality Analyst' },
  { Icon: Activity,     label: 'AI Reliability Engineer' },
  { Icon: TestTube,     label: 'AI Testing Specialist' },
  { Icon: Shield,       label: 'AI Safety Analyst' },
  { Icon: CheckSquare,  label: 'AI Governance Analyst' },
  { Icon: Scale,        label: 'AI Alignment Specialist' },
  { Icon: Award,        label: 'AI Trust Engineer' },
];

const audience = [
  { Icon: Code2,     label: 'AI Engineers',       desc: 'Build and deploy AI systems with evaluation skills.' },
  { Icon: Layers,    label: 'Software Developers', desc: 'Validate AI-powered code and software interfaces.' },
  { Icon: Users,     label: 'Freshers',            desc: 'Enter the fastest-growing field in AI.' },
  { Icon: TestTube,  label: 'Test Engineers',      desc: 'Evolve testing skills into AI quality engineering.' },
];

export default function CAEPPage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section className="page-hero">
        <div className="container-xl">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="badge-pill mb-4"><FlaskConical size={13} /> Certification Program</div>
              <nav style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}><Home size={12} />Home</Link>
                <Breadcrumb size={12} /><span>Courses</span>
                <Breadcrumb size={12} /><span style={{ color: 'var(--orange)' }}>Certified AI Evaluation Professional</span>
              </nav>
              <div className="icon-wrap icon-xl mb-4 anim-float"><FlaskConical size={34} strokeWidth={1.5} /></div>
              <h1 style={{ fontSize: 'clamp(28px,4.5vw,56px)',fontWeight:900,lineHeight:1.05,marginBottom:24,color:'#fff' }}>
                CERTIFIED<br /><span style={{ color:'var(--orange)' }}>AI EVALUATION</span><br />PROFESSIONAL
              </h1>
              <h3 style={{ fontSize:18,fontWeight:700,color:'#fff',marginBottom:6 }}>Trust AI Before You Deploy It.</h3>
              <h3 style={{ fontSize:15,fontWeight:600,color:'var(--text-secondary)',marginBottom:24 }}>Test. Validate. Measure. Improve.</h3>
              <p style={{ fontSize:15,color:'var(--text-secondary)',lineHeight:1.75,marginBottom:32,maxWidth:500 }}>
                Learn how to evaluate AI systems for quality, safety, alignment, fairness, compliance and production readiness.
              </p>
              <a href="#register" className="btn-orange">REGISTER INTEREST <ArrowRight size={16} /></a>
            </div>

            {/* Right panel */}
            <div className="col-12 col-lg-6">
              <div style={{ background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:16,padding:28 }}>
                <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:20 }}>
                  {[{l:'Accuracy Score',v:'92%',c:'var(--orange)'},{l:'Safety Rating',v:'96.7%',c:'#4CAF50'},{l:'Bias Index',v:'0.03',c:'var(--orange)'},{l:'Evaluations Run',v:'12,540',c:'#fff'}].map(m => (
                    <div key={m.l} style={{ background:'rgba(255,255,255,0.03)',borderRadius:8,padding:14 }}>
                      <p style={{ fontSize:10,color:'var(--text-muted)',marginBottom:4 }}>{m.l}</p>
                      <p style={{ fontSize:22,fontWeight:900,color:m.c }}>{m.v}</p>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize:11,fontWeight:700,color:'var(--orange)',letterSpacing:'1.5px',textTransform:'uppercase',marginBottom:12 }}>AI IS EVERYWHERE. FEW KNOW HOW TO EVALUATE IT.</p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {skills.map(s => (
                    <span key={s.label} className="tech-chip">
                      <s.Icon size={11} style={{ color:'var(--orange)' }} className={s.anim} />{s.label}
                    </span>
                  ))}
                </div>
                <div style={{ borderTop:'1px solid var(--border-card)',paddingTop:16 }}>
                  <p style={{ fontSize:12,fontWeight:700,color:'rgba(255,255,255,0.4)',textTransform:'uppercase',letterSpacing:'1px',marginBottom:6 }}>OUR PROMISE TO YOU</p>
                  <p style={{ fontSize:14,fontWeight:800,color:'#fff',marginBottom:4 }}>TRAIN INSIDE A REAL AI EVALUATION ENVIRONMENT</p>
                  <p style={{ fontSize:12,color:'var(--text-muted)' }}>NOT A CLASSROOM. NOT A SIMULATION.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── REAL PROMISE ── */}
      <section style={{ background:'var(--bg-card)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">Our Promise to You</div>
              <h2 style={{ fontSize:'clamp(26px,4vw,44px)',fontWeight:900,marginBottom:12,lineHeight:1.1,color:'#fff' }}>
                EVALUATE REAL AI SYSTEMS.<br /><span style={{ color:'var(--orange)' }}>GET REAL-WORLD READY.</span>
              </h2>
              <p style={{ fontSize:14,color:'var(--text-muted)',letterSpacing:'1px' }}>NOT A CLASSROOM. NOT A SIMULATION.</p>
            </div>
          </RevealSection>
          <div className="row g-4">
            {realPromise.map((rp, i) => (
              <div key={rp.label} className="col-12 col-sm-6 col-lg-3">
                <RevealSection delay={i * 70}>
                  <div className="gs-card" style={{ padding:28,textAlign:'center',height:'100%' }}>
                    <div className={`icon-wrap icon-lg mx-auto mb-4 ${rp.anim}`}><rp.Icon size={28} strokeWidth={1.6} /></div>
                    <p style={{ fontSize:15,fontWeight:800,color:'var(--orange)',marginBottom:8 }}>{rp.label}</p>
                    <p style={{ fontSize:13,color:'var(--text-secondary)',lineHeight:1.6 }}>{rp.desc}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
          <RevealSection delay={100}>
            <div className="text-center mt-5">
              <p style={{ fontSize:13,color:'var(--text-muted)',letterSpacing:'1.5px',textTransform:'uppercase' }}>REAL TOOLS &nbsp;·&nbsp; REAL DATA &nbsp;·&nbsp; REAL EVALUATIONS.</p>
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
              <h2 style={{ fontSize:'clamp(28px,4vw,48px)',fontWeight:900,marginBottom:12,color:'#fff' }}>
                10 MODULES. <span style={{ color:'var(--orange)' }}>ONE DISCIPLINE.</span>
              </h2>
              <p style={{ fontSize:15,color:'var(--text-secondary)',maxWidth:540,margin:'0 auto' }}>A comprehensive 8-week journey covering the entire AI evaluation lifecycle.</p>
            </div>
          </RevealSection>
          <div className="row g-4">
            {modules.map((mod, i) => (
              <div key={mod.num} className="col-12 col-md-6 col-xl-4">
                <RevealSection delay={i * 50}>
                  <div className="module-card" style={{ height:'100%' }}>
                    <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:14 }}>
                      <div className="icon-wrap icon-sm hover-glow"><mod.Icon size={16} strokeWidth={1.8} /></div>
                      <span className="module-number">MODULE {mod.num}</span>
                    </div>
                    <h4 style={{ fontSize:15,fontWeight:800,marginBottom:8,lineHeight:1.3,color:'#fff' }}>{mod.title}</h4>
                    <p style={{ fontSize:13,color:'var(--text-secondary)',lineHeight:1.6,marginBottom:8 }}>{mod.desc}</p>
                    <span className="module-week">{mod.week}</span>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVAL IN ACTION ── */}
      <section style={{ background:'var(--bg-card)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="text-center mb-5">
              <div className="section-label mb-3">AI Evaluation in Action</div>
              <h2 style={{ fontSize:'clamp(24px,3.5vw,40px)',fontWeight:900,marginBottom:12,color:'#fff' }}>
                Real Evaluations. <span style={{ color:'var(--orange)' }}>Real Impact.</span>
              </h2>
            </div>
          </RevealSection>
          <div className="row g-3">
            {evalActions.map((e, i) => (
              <div key={e.label} className="col-6 col-md-4 col-lg-3">
                <RevealSection delay={i * 50}>
                  <div className="scenario-card">
                    <div className="icon-wrap icon-md mx-auto mb-3 anim-float"><e.Icon size={22} strokeWidth={1.8} /></div>
                    <p style={{ fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.8)' }}>{e.label}</p>
                  </div>
                </RevealSection>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREERS ── */}
      <section style={{ background:'var(--bg-primary)',padding:'88px 0' }}>
        <div className="container-xl">
          <RevealSection>
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-5">
                <div className="section-label mb-3">Career Opportunities</div>
                <h2 style={{ fontSize:'clamp(26px,3.5vw,40px)',fontWeight:900,marginBottom:16,color:'#fff' }}>
                  High Growth.<br /><span style={{ color:'var(--orange)' }}>High Impact Future.</span>
                </h2>
                <p style={{ fontSize:15,color:'var(--text-secondary)',lineHeight:1.75,marginBottom:28 }}>AI evaluators are among the most urgently needed professionals in the AI industry.</p>
                <a href="#register" className="btn-orange">Register Interest <ArrowRight size={15} /></a>
              </div>
              <div className="col-12 col-lg-7">
                <div style={{ display:'flex',flexWrap:'wrap',gap:10 }}>
                  {careers.map(c => (
                    <div key={c.label} className="career-badge hover-bounce">
                      <c.Icon size={13} style={{ color:'var(--orange)' }} />{c.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── AUDIENCE ── */}
      <section style={{ background:'var(--bg-card)',padding:'88px 0' }}>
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
                    <div className="audience-icon hover-float"><a.Icon size={26} strokeWidth={1.8} /></div>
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
              <div className="section-label mb-4">Begin Your AI Evaluation Career</div>
              <h2 style={{ fontSize:'clamp(26px,4vw,50px)',fontWeight:900,marginBottom:16,lineHeight:1.1,color:'#fff' }}>
                THE FUTURE OF AI DEPENDS ON <span style={{ color:'var(--orange)' }}>TRUST.</span>
              </h2>
              <p style={{ fontSize:16,color:'var(--text-secondary)',maxWidth:520,margin:'0 auto 36px',lineHeight:1.7 }}>Real AI. Real Evaluation. Real Impact.</p>
              <div className="d-flex align-items-center justify-content-center flex-wrap gap-3 mb-5">
                {['Expert-Led Training','Hands-On Labs','Industry Recognised','Career Transformation'].map(t => (
                  <span key={t} className="tech-chip"><CheckCircle size={12} style={{ color:'var(--orange)' }} />{t}</span>
                ))}
              </div>
              <a href="#register" className="btn-orange" style={{ fontSize:16,padding:'16px 40px' }}>
                REGISTER INTEREST <ArrowRight size={18} />
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
