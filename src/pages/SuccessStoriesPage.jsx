import React, { useState } from 'react';
import './SuccessStoriesPage.css';

const resources = [
  {
    id: 1,
    title: 'AIGP Certification Exam Prep Guide',
    category: 'AI Governance',
    type: 'Exam Guide',
    pages: 24,
    size: '718 KB',
    description: 'Supercharge your preparation for the IAPP Certified Artificial Intelligence Governance Professional (AIGP) exam.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/1.jpg'
  },
  {
    id: 2,
    title: '50 Essential AIGP Interview Questions',
    category: 'AI Governance',
    type: 'Interview Prep',
    pages: 18,
    size: '524 KB',
    description: 'Top 50 interview questions and authoritative answers for AI Governance roles.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/2.jpg'
  },
  {
    id: 3,
    title: 'AI Governance Frameworks Quick Reference',
    category: 'AI Governance',
    type: 'Quick Reference',
    pages: 12,
    size: '324 KB',
    description: 'Cheat sheet comparing NIST AI RMF, EU AI Act, and ISO/IEC 42001.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/3.jpg'
  },
  {
    id: 4,
    title: 'AI Security Certification Exam Prep',
    category: 'AI Security',
    type: 'Exam Guide',
    pages: 28,
    size: '502 KB',
    description: 'Essential exam preparation guide for AI Security and Machine Learning engineering roles.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/4.jpg'
  },
  {
    id: 5,
    title: 'AI Security Engineer Interview Guide',
    category: 'AI Security',
    type: 'Interview Prep',
    pages: 15,
    size: '263 KB',
    description: 'A comprehensive guide to cracking the AI/ML security engineer interview.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/5.jpg'
  },
  {
    id: 6,
    title: 'Identity & Access Management Career Roadmap',
    category: 'Identity & Access Management (IAM)',
    type: 'Career Guide',
    pages: 8,
    size: '381 KB',
    description: 'Step-by-step career path to becoming a high-earning IAM architect or consultant.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/6.png'
  },
  {
    id: 7,
    title: 'IAM Implementation & Exam Prep Guide',
    category: 'Identity & Access Management (IAM)',
    type: 'Exam Guide',
    pages: 22,
    size: '638 KB',
    description: 'Complete guide covering OAuth2, OIDC, SAML, and Directory Services for IAM exams.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/7.png'
  },
  {
    id: 8,
    title: 'IAM Specialist Technical Interview Guide',
    category: 'Identity & Access Management (IAM)',
    type: 'Interview Prep',
    pages: 19,
    size: '574 KB',
    description: 'Cracking technical interviews for CIAM, PAM, and Enterprise Identity positions.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/8.png'
  },
  {
    id: 9,
    title: 'MITRE ATT&CK Matrix Quick Reference',
    category: 'Security Operations (SOC/DFIR)',
    type: 'Quick Reference',
    pages: 10,
    size: '278 KB',
    description: 'A compact reference guide mapping adversary tactics and key defense controls.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/9.png'
  },
  {
    id: 10,
    title: 'OWASP Top 10 for LLM Applications 2026',
    category: 'AI Security',
    type: 'Cheat Sheet',
    pages: 14,
    size: '247 KB',
    description: 'A clean reference guide detailing top vulnerabilities in Large Language Models.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/10.png'
  },
  {
    id: 11,
    title: 'SOC & DFIR Specialist Exam Prep Guide',
    category: 'Security Operations (SOC/DFIR)',
    type: 'Exam Guide',
    pages: 32,
    size: '1.1 MB',
    description: 'All-in-one preparation guide covering advanced threat hunting and digital forensics.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/11.png'
  },
  {
    id: 12,
    title: 'SOC Analyst & DFIR Lead Interview Guide',
    category: 'Security Operations (SOC/DFIR)',
    type: 'Interview Prep',
    pages: 26,
    size: '1.2 MB',
    description: 'Top interview questions for tier-1 to tier-3 security analysts and team leads.',
    image: 'https://globalsoc.ai/assets/images/Lead%20magnets/12.png'
  }
];

const alumni = [
  {
    id: 1,
    initials: 'ER',
    name: 'Elena Rostova',
    title: 'Senior AI Security Analyst',
    quote: 'This program changed how I approach security forever. The hands-on AI threat hunting was a game-changer.',
    story: 'From IT Helpdesk to leading a Tier 2 AI SOC team.'
  },
  {
    id: 2,
    initials: 'MC',
    name: 'Marcus Chen',
    title: 'Cyber Intelligence Lead',
    quote: 'From zero to enterprise SOC. The strategic focus on integrating AI with intelligence is unmatched.',
    story: 'Transitioned from Network Admin to a strategic Intelligence Lead.'
  },
  {
    id: 3,
    initials: 'SJ',
    name: 'Sarah Jenkins',
    title: 'Enterprise SOC Manager',
    quote: 'I learned to orchestrate AI so my team could focus on what humans do best: advanced investigation.',
    story: 'Overcame alert fatigue to become a global SOC leader.'
  }
];

export default function SuccessStoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'AI Governance', 'AI Security', 'Identity & Access Management (IAM)', 'Security Operations (SOC/DFIR)'];
  
  const filteredResources = resources.filter(resource => {
    const categoryMatch = selectedCategory === 'All' || resource.category === selectedCategory;
    const searchMatch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <div className="ss-page">

      {/* ══════════════════════════════════════════════════════════════
          SECTION 1 – HERO
      ══════════════════════════════════════════════════════════════ */}
      <section className="ss-hero">
        <div className="ss-hero__bg-glow" />
        <div className="ss-hero__content">
          <p className="ss-label">GLOBAL SOC ACADEMY</p>
          <h1 className="ss-hero__title">
            Alumni <span className="text-orange">Resources</span>
          </h1>
          <p className="ss-hero__subtitle">
            From learning to leading in AI-powered cybersecurity.<br />
            Discover how our graduates transformed their careers.
          </p>
        </div>
        <div className="ss-hero__tab">
          <span>KNOWLEDGE BASE</span>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2 – FREE INDUSTRY RESOURCES
      ══════════════════════════════════════════════════════════════ */}
      <section className="ss-belief">
        <div className="ss-container">
          <div style={{ marginBottom: '60px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
              <div style={{ width: '40px', height: '1px', background: 'var(--orange)' }}></div>
              <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '2px', color: 'var(--orange)', textTransform: 'uppercase' }}>
                Knowledge Base
              </span>
            </div>
            <h2 className="ss-belief__heading" style={{ marginBottom: '24px', color: '#fff' }}>
              Free Industry <span className="text-orange">Resources</span>
            </h2>
            <p style={{ fontSize: '18px', color: '#a0a0b8', lineHeight: '1.6', maxWidth: '800px' }}>
              Equipping the next generation of AI-empowered defenders with authoritative exam preps, technical interview guides, and architectural playbooks.
            </p>
          </div>

          {/* Search and Filters */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ marginBottom: '32px', position: 'relative' }}>
              <input
                type="text"
                placeholder="Search resources by title or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  fontSize: '16px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <span style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', color: '#666' }}>🔍</span>
            </div>

            <div style={{ marginBottom: '24px', fontSize: '14px', color: '#a0a0b8' }}>
              Showing {filteredResources.length} of {resources.length} guides
            </div>

            {/* Category Buttons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: '10px 20px',
                    fontSize: '14px',
                    fontWeight: selectedCategory === category ? '700' : '500',
                    background: selectedCategory === category ? 'var(--orange)' : 'rgba(255, 255, 255, 0.05)',
                    color: selectedCategory === category ? '#000' : '#fff',
                    border: '1px solid ' + (selectedCategory === category ? 'var(--orange)' : 'rgba(255, 255, 255, 0.1)'),
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (selectedCategory !== category) {
                      e.target.style.borderColor = 'rgba(255, 102, 0, 0.3)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedCategory !== category) {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    }
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Resources Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '32px' }}>
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 102, 0, 0.3)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                }}
              >
                <div style={{ overflow: 'hidden', height: '200px' }}>
                  <img
                    src={resource.image}
                    alt={resource.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <span style={{
                      fontSize: '12px',
                      fontWeight: '700',
                      letterSpacing: '1px',
                      color: 'var(--orange)',
                      textTransform: 'uppercase'
                    }}>
                      {resource.type}
                    </span>
                  </div>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '700',
                    color: '#fff',
                    marginBottom: '12px',
                    lineHeight: '1.4'
                  }}>
                    {resource.title}
                  </h3>
                  <p style={{
                    fontSize: '15px',
                    color: '#a0a0b8',
                    lineHeight: '1.6',
                    marginBottom: '16px',
                  }}>
                    {resource.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    marginBottom: '16px',
                    fontSize: '13px',
                    color: '#a0a0b8'
                  }}>
                    <span>{resource.pages} Pages</span>
                    <span>•</span>
                    <span>{resource.size}</span>
                  </div>
                  <button style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'transparent',
                    color: 'var(--orange)',
                    border: '1px solid rgba(255, 102, 0, 0.3)',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--orange)';
                    e.currentTarget.style.color = '#000';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--orange)';
                  }}
                  >
                    Get Instant Access →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3 – MEET OUR ALUMNI
      ══════════════════════════════════════════════════════════════ */}
      <section className="ss-why" style={{ paddingTop: '120px', paddingBottom: '120px' }}>
        <div className="ss-container">
          <div style={{ marginBottom: '80px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
              <div style={{ width: '40px', height: '1px', background: 'var(--orange)' }}></div>
              <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '2px', color: 'var(--orange)', textTransform: 'uppercase' }}>
                OUR NETWORK
              </span>
            </div>
            <h2 className="ss-section-title" style={{ marginBottom: '40px' }}>Meet Our Alumni</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
            {alumni.map((person) => (
              <div
                key={person.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '16px',
                  padding: '40px',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 102, 0, 0.3)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '24px'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--orange), #ff8c00)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#fff'
                  }}>
                    {person.initials}
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#fff',
                      margin: '0 0 4px 0'
                    }}>
                      {person.name}
                    </h4>
                    <p style={{
                      fontSize: '14px',
                      color: 'var(--orange)',
                      margin: '0',
                      fontWeight: '600'
                    }}>
                      {person.title}
                    </p>
                  </div>
                </div>
                <blockquote style={{
                  fontSize: '16px',
                  color: '#fff',
                  fontStyle: 'italic',
                  margin: '24px 0',
                  paddingLeft: '16px',
                  borderLeft: '3px solid var(--orange)',
                  lineHeight: '1.6'
                }}>
                  "{person.quote}"
                </blockquote>
                <p style={{
                  fontSize: '15px',
                  color: '#a0a0b8',
                  marginBottom: '20px',
                  lineHeight: '1.6'
                }}>
                  {person.story}
                </p>
                <button style={{
                  background: 'transparent',
                  color: 'var(--orange)',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  padding: '0',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.7';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
                >
                  Read Full Story →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
