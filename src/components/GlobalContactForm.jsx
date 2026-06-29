import { useState, useEffect } from 'react';
import { User, Mail, Globe, Building, Briefcase, MessageSquare, ArrowRight, Loader2, CheckCircle } from 'lucide-react';

const countriesData = [
  { name: 'United States', code: '+1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { name: 'Canada', code: '+1', flag: '🇨🇦' },
  { name: 'Australia', code: '+61', flag: '🇦🇺' },
  { name: 'India', code: '+91', flag: '🇮🇳' },
  { name: 'Germany', code: '+49', flag: '🇩🇪' },
  { name: 'France', code: '+33', flag: '🇫🇷' },
  { name: 'Japan', code: '+81', flag: '🇯🇵' },
  { name: 'Brazil', code: '+55', flag: '🇧🇷' },
  { name: 'Mexico', code: '+52', flag: '🇲🇽' },
  { name: 'Singapore', code: '+65', flag: '🇸🇬' },
  { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
  { name: 'South Africa', code: '+27', flag: '🇿🇦' },
  { name: 'Other', code: '', flag: '🌐' }
];

const interestsData = [
  'Getting Protected (SOC, MDR, etc.)',
  'Enterprise Solutions',
  'Franchise Opportunity',
  'Career / Training Program',
  'Media Inquiry',
  'Other'
];

export default function GlobalContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    phonePrefix: '+1',
    phone: '',
    company: '',
    interest: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Sync prefix when country changes
  useEffect(() => {
    const selected = countriesData.find(c => c.name === formData.country);
    if (selected && selected.code) {
      setFormData(prev => ({ ...prev, phonePrefix: selected.code }));
    }
  }, [formData.country]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.country) newErrors.country = 'Please select a country';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.interest) newErrors.interest = 'Please select a subject';
    if (!formData.message.trim()) newErrors.message = 'How can we help is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        country: '',
        phonePrefix: '+1',
        phone: '',
        company: '',
        interest: '',
        message: ''
      });
    }, 1200);
  };

  return (
    <section className="contact-section" id="contact" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="container-xl">
        <div className="contact-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {isSubmitted ? (
            <div className="success-message text-center">
              <div className="d-inline-flex align-items-center justify-content-center success-icon anim-bounce" style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255, 102, 0, 0.1)', color: 'var(--orange)', marginBottom: 24 }}>
                <CheckCircle size={32} />
              </div>
              <h3 className="contact-title" style={{ color: '#fff' }}>Message Sent!</h3>
              <p className="contact-subtitle" style={{ maxWidth: 500, margin: '12px auto 32px' }}>
                Thank you for reaching out. Our team will get back to you shortly.
              </p>
              <button onClick={() => setIsSubmitted(false)} className="btn-orange">
                Send Another Message <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="needs-validation">
              <div className="text-center mb-5">
                <h2 className="contact-title">Start the conversation Today.</h2>
                <p className="contact-subtitle">Fill out the form below and our team will get back to you shortly.</p>
              </div>

              <div className="row g-4">
                {/* First Name */}
                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">First Name <span>*</span></label>
                    <div className="input-container">
                      <User size={18} className="input-icon" />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        className={`form-input ${errors.firstName ? 'is-invalid' : ''}`}
                      />
                    </div>
                    {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                  </div>
                </div>

                {/* Last Name */}
                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">Last Name <span>*</span></label>
                    <div className="input-container">
                      <User size={18} className="input-icon" />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        className={`form-input ${errors.lastName ? 'is-invalid' : ''}`}
                      />
                    </div>
                    {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                  </div>
                </div>

                {/* Email */}
                <div className="col-12">
                  <div className="form-group">
                    <label className="form-label">Email/WorkEmail <span>*</span></label>
                    <div className="input-container">
                      <Mail size={18} className="input-icon" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                      />
                    </div>
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                </div>

                {/* Country */}
                <div className="col-12">
                  <div className="form-group">
                    <label className="form-label">Country <span>*</span></label>
                    <div className="input-container">
                      <Globe size={18} className="input-icon" />
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className={`form-input form-select ${errors.country ? 'is-invalid' : ''}`}
                      >
                        <option value="" disabled hidden>Select your country</option>
                        {countriesData.map(c => (
                          <option key={c.name} value={c.name}>
                            {c.flag} {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.country && <span className="error-text">{errors.country}</span>}
                  </div>
                </div>

                {/* Phone Number */}
                <div className="col-12">
                  <div className="form-group">
                    <label className="form-label">Phone Number <span>*</span></label>
                    <div className="phone-input-group">
                      <select
                        name="phonePrefix"
                        value={formData.phonePrefix}
                        onChange={handleChange}
                        className="phone-prefix-select"
                        aria-label="Phone country code prefix"
                      >
                        {countriesData.filter(c => c.code).map(c => (
                          <option key={c.name} value={c.code}>
                            {c.flag} {c.code}
                          </option>
                        ))}
                      </select>
                      <div className="input-container flex-grow-1">
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="1 (702) 123-4567"
                          className={`form-input no-icon ${errors.phone ? 'is-invalid' : ''}`}
                          style={{ paddingLeft: '16px' }}
                        />
                      </div>
                    </div>
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                {/* Company / Organization */}
                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">Company / Organization</label>
                    <div className="input-container">
                      <Building size={18} className="input-icon" />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Enterprise Corp"
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>

                {/* I'm interested in... */}
                <div className="col-12 col-md-6">
                  <div className="form-group">
                    <label className="form-label">I'm interested in... <span>*</span></label>
                    <div className="input-container">
                      <Briefcase size={18} className="input-icon" />
                      <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className={`form-input form-select ${errors.interest ? 'is-invalid' : ''}`}
                      >
                        <option value="" disabled hidden>Select subject</option>
                        {interestsData.map(i => (
                          <option key={i} value={i}>{i}</option>
                        ))}
                      </select>
                    </div>
                    {errors.interest && <span className="error-text">{errors.interest}</span>}
                  </div>
                </div>

                {/* How can we help? */}
                <div className="col-12">
                  <div className="form-group">
                    <label className="form-label">How can we help? <span>*</span></label>
                    <div className="input-container" style={{ alignItems: 'flex-start' }}>
                      <MessageSquare size={18} className="input-icon" style={{ top: '16px' }} />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your security needs..."
                        rows={4}
                        className={`form-input ${errors.message ? 'is-invalid' : ''}`}
                        style={{ resize: 'vertical' }}
                      />
                    </div>
                    {errors.message && <span className="error-text">{errors.message}</span>}
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center mt-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-orange w-100 justify-content-center"
                  style={{ padding: '16px', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="anim-spin me-2" />
                      Submitting...
                    </>
                  ) : (
                    'Get Protected Now'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
