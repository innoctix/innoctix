import { useState } from 'react';

export default function Landing({ theme: _theme }: { theme: string }) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    product: 'CodeOctix & CodeAPI (Full Suite)',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setContactForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const mailData = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Innoctix Enterprise Inquiry: ${contactForm.product} - ${contactForm.company || contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\n` +
      `Work Email: ${contactForm.email}\n` +
      `Company / Organization: ${contactForm.company || 'N/A'}\n` +
      `Interested Product: ${contactForm.product}\n\n` +
      `Requirements / Message:\n${contactForm.message}`
    );
    window.open(`mailto:innoctix@gmail.com?subject=${subject}&body=${body}`, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="space-y-28 pb-24">
      {/* 1. HERO SECTION - COMMERCIAL VALUE PROP */}
      <section className="relative pt-10 pb-16 md:pt-18 md:pb-24 overflow-hidden" id="home">
        {/* Dynamic Dual Ambient Background Glows */}
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-primary/15 blur-[140px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-1/3 right-1/4 translate-x-1/3 -translate-y-1/2 w-[500px] h-[300px] bg-secondary/15 blur-[150px] rounded-full pointer-events-none -z-10" />

        <div className="view-container px-6 text-center">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary mb-6 backdrop-blur shadow-sm">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            <span>Enterprise Developer Platforms & Sandboxed Cloud Runtimes</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-headerColor leading-[1.12] max-w-4xl mx-auto">
            Powerful developer tools &{' '}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              secure code execution
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-xl text-mutedText max-w-2xl mx-auto font-normal leading-relaxed">
            Innoctix builds industry-leading platforms for algorithmic learning, automated exam proctoring, and high-throughput sandboxed code execution.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#products"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-8 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:opacity-95 hover:scale-[1.02] transition-all"
            >
              <span>Explore Our Products</span>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>

            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-borderColor bg-cardBg px-8 text-sm font-semibold text-textColor hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <span>Talk to Sales</span>
            </a>
          </div>

          {/* Value Metrics */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto glass-panel rounded-2xl p-6">
            <div className="text-center p-2">
              <div className="text-2xl sm:text-3xl font-black text-headerColor">15+</div>
              <div className="text-xs text-mutedText font-medium mt-1">Multi-Language Runtimes</div>
            </div>
            <div className="text-center p-2">
              <div className="text-2xl sm:text-3xl font-black text-headerColor">&lt; 50ms</div>
              <div className="text-xs text-mutedText font-medium mt-1">Execution Dispatch Time</div>
            </div>
            <div className="text-center p-2">
              <div className="text-2xl sm:text-3xl font-black text-headerColor">100%</div>
              <div className="text-xs text-mutedText font-medium mt-1">Isolated Sandbox Containers</div>
            </div>
            <div className="text-center p-2">
              <div className="text-2xl sm:text-3xl font-black text-headerColor">AI-Powered</div>
              <div className="text-xs text-mutedText font-medium mt-1">Socratic Tutoring Engine</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PRODUCTS SPOTLIGHT SECTION */}
      <section className="view-container px-6" id="products">
        <div className="text-center space-y-3 mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-primary">Our Commercial Products</div>
          <h2 className="text-3xl sm:text-5xl font-black text-headerColor">
            Engineered for Developers, Built for Scale
          </h2>
          <p className="text-sm sm:text-base text-mutedText max-w-2xl mx-auto">
            Choose the platform tailored to your organization’s needs — or deploy our full unified suite.
          </p>
        </div>

        {/* 2-Column Flagship Product Showcase */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* PRODUCT 1: CODEOCTIX */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-8 border-2 border-primary/20 hover:border-primary">
            <div className="space-y-6">
              {/* Product Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderColor pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary font-black text-xl shadow-inner">
                    CO
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Education & Contests
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-headerColor">CodeOctix</h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Live Platform</span>
                </span>
              </div>

              {/* Tagline & Pitch */}
              <div>
                <h4 className="text-base sm:text-lg font-bold text-secondary">
                  Interactive Contest Hosting, Algorithmic Practice & Socratic AI Tutoring
                </h4>
                <p className="text-sm text-mutedText leading-relaxed mt-2">
                  An all-in-one competitive programming platform for universities, bootcamps, and hiring teams. Host secure proctored contests with real-time test evaluation and automated anti-cheat monitoring.
                </p>
              </div>

              {/* Core Feature Checklist */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-mutedText">
                  Key Capabilities
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-primary font-black mt-0.5">✓</span>
                    <span><strong>Automated Contest Proctoring:</strong> Fullscreen lock enforcement, tab-switch monitoring, and real-time violation tracking.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-primary font-black mt-0.5">✓</span>
                    <span><strong>Integrated Monaco Editor:</strong> Multi-language syntax highlighting, test runner, and instant pass/fail execution feedback.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-primary font-black mt-0.5">✓</span>
                    <span><strong>Contextual Socratic AI Tutor:</strong> Provides guided hints and time/space complexity analysis without spoiling answers.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-primary font-black mt-0.5">✓</span>
                    <span><strong>Live Leaderboards:</strong> Real-time ranking updates, penalty calculations, and contestant performance metrics.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-borderColor flex flex-wrap items-center justify-between gap-4">
              <a
                href="http://localhost:5174"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/20 hover:opacity-90 transition"
              >
                <span>Launch CodeOctix Platform</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>

              <a
                href="#contact"
                className="text-xs font-semibold text-secondary hover:text-primary transition underline-offset-4 hover:underline"
              >
                Request Custom Plan →
              </a>
            </div>
          </div>

          {/* PRODUCT 2: CODEAPI */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-8 border-2 border-secondary/20 hover:border-secondary">
            <div className="space-y-6">
              {/* Product Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderColor pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary font-black text-xl shadow-inner">
                    CA
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                      Cloud & Developer APIs
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-headerColor">CodeAPI</h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Live Engine</span>
                </span>
              </div>

              {/* Tagline & Pitch */}
              <div>
                <h4 className="text-base sm:text-lg font-bold text-secondary">
                  High-Throughput Multi-Tenant Sandboxed Code Execution Engine
                </h4>
                <p className="text-sm text-mutedText leading-relaxed mt-2">
                  A developer-first execution infrastructure that safely runs untrusted multi-language code inside isolated Docker containers with real-time lifecycle streaming and strict resource caps.
                </p>
              </div>

              {/* Core Feature Checklist */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-mutedText">
                  Key Capabilities
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-secondary font-black mt-0.5">✓</span>
                    <span><strong>Ephemeral Docker Sandboxes:</strong> 15+ pre-warmed language environments with strict memory, CPU, and network isolation.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-secondary font-black mt-0.5">✓</span>
                    <span><strong>Async Task Queuing:</strong> Celery task workers with Redis pub/sub for real-time status streaming.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-secondary font-black mt-0.5">✓</span>
                    <span><strong>Output Artifact Lifecycle:</strong> Automatic capture of generated files, plots, and signed temporary downloads.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-textColor">
                    <span className="text-secondary font-black mt-0.5">✓</span>
                    <span><strong>Developer API Keys & Metering:</strong> Project-scoped API keys, rate limits, webhooks, and tiered quota management.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-borderColor flex flex-wrap items-center justify-between gap-4">
              <a
                href="http://localhost:5173"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-secondary/20 hover:opacity-90 transition"
              >
                <span>Launch CodeAPI Console</span>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>

              <a
                href="#contact"
                className="text-xs font-semibold text-secondary hover:text-primary transition underline-offset-4 hover:underline"
              >
                API Key & Quota Inquiry →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE INNOCTIX ARCHITECTURE */}
      <section className="view-container px-6" id="why-innoctix">
        <div className="text-center space-y-3 mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-primary">Enterprise Architecture</div>
          <h2 className="text-3xl sm:text-4xl font-black text-headerColor">
            Why Teams Choose Innoctix
          </h2>
          <p className="text-sm text-mutedText max-w-xl mx-auto">
            Built from the ground up for high reliability, enterprise security, and seamless developer experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl p-7 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              01
            </div>
            <h3 className="text-lg font-bold text-headerColor">True Sandboxed Isolation</h3>
            <p className="text-xs sm:text-sm text-mutedText leading-relaxed">
              Every execution runs in an ephemeral container with strict CPU, memory, timeout, and process bounds to prevent malicious system access.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary font-bold">
              02
            </div>
            <h3 className="text-lg font-bold text-headerColor">Sub-50ms Low Latency</h3>
            <p className="text-xs sm:text-sm text-mutedText leading-relaxed">
              Pre-warmed runtime pools and asynchronous worker queuing via Redis ensure instant feedback for interactive user code runs.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent font-bold">
              03
            </div>
            <h3 className="text-lg font-bold text-headerColor">Single Sign-On (SSO)</h3>
            <p className="text-xs sm:text-sm text-mutedText leading-relaxed">
              Unified cross-platform authentication supporting Google, GitHub, Microsoft, GitLab, and enterprise identity realms.
            </p>
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL CONTACT & DEMO REQUEST - PERFECTLY HARMONIZED COLOR THEME */}
      <section className="view-container px-6" id="contact">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-8">
          <div className="text-xs font-bold uppercase tracking-widest text-primary">Get In Touch</div>
          <h2 className="text-3xl sm:text-4xl font-black text-headerColor">
            Ready to Deploy Innoctix?
          </h2>
          <p className="text-sm text-mutedText">
            Contact our engineering and sales team for custom deployments, volume API quotas, or contest platform demos.
          </p>
        </div>

        {/* Harmonized Form Container Card */}
        <div className="max-w-xl mx-auto glass-card rounded-3xl p-8 sm:p-10 border-2 border-borderColor">
          {submitted && (
            <div className="mb-6 p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold text-center">
              ✓ Thank you! Your email client has been prepared. We'll be in touch shortly.
            </div>
          )}

          <form onSubmit={mailData} className="space-y-5 text-left">
            <div>
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-mutedText mb-2">
                Full Name <span className="text-primary">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={contactForm.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="theme-input w-full h-11 px-4 rounded-xl text-sm placeholder:text-mutedText/70"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-mutedText mb-2">
                  Work Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={contactForm.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                  className="theme-input w-full h-11 px-4 rounded-xl text-sm placeholder:text-mutedText/70"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-xs font-bold uppercase tracking-wider text-mutedText mb-2">
                  Company / Organization
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={contactForm.company}
                  onChange={handleChange}
                  placeholder="Acme Inc. / Stanford"
                  className="theme-input w-full h-11 px-4 rounded-xl text-sm placeholder:text-mutedText/70"
                />
              </div>
            </div>

            <div>
              <label htmlFor="product" className="block text-xs font-bold uppercase tracking-wider text-mutedText mb-2">
                Product of Interest <span className="text-primary">*</span>
              </label>
              <select
                id="product"
                name="product"
                value={contactForm.product}
                onChange={handleChange}
                className="theme-input w-full h-11 px-4 rounded-xl text-sm font-medium cursor-pointer"
              >
                <option value="CodeOctix (Learning & Contest Platform)" className="bg-cardBg text-textColor">CodeOctix (Learning & Contest Platform)</option>
                <option value="CodeAPI (Sandboxed Code Execution Engine)" className="bg-cardBg text-textColor">CodeAPI (Sandboxed Code Execution Engine)</option>
                <option value="CodeOctix & CodeAPI (Full Suite)" className="bg-cardBg text-textColor">CodeOctix & CodeAPI (Full Enterprise Suite)</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-mutedText mb-2">
                Requirements / Project Scope <span className="text-primary">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={contactForm.message}
                onChange={handleChange}
                placeholder="Describe your use case, estimated user volume, or API quota needs..."
                required
                className="theme-input w-full p-4 rounded-xl text-sm placeholder:text-mutedText/70 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:opacity-95 hover:scale-[1.01] transition-all cursor-pointer mt-2"
            >
              Submit Enterprise Inquiry
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
