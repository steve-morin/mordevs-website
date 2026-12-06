// Lucide icon paths (ISC license, https://lucide.dev), matching the icons used on mordevs.abacusai.app.
const ICONS = {
  'database': "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"></ellipse><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"></path><path d=\"M3 12A9 3 0 0 0 21 12\"></path>",
  'zap': "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"></path>",
  'code-xml': "<path d=\"m18 16 4-4-4-4\"></path><path d=\"m6 8-4 4 4 4\"></path><path d=\"m14.5 4-5 16\"></path>",
  'arrow-right': "<path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path>",
  'cloud': "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>",
  'workflow': "<rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"></rect><path d=\"M7 11v4a2 2 0 0 0 2 2h4\"></path><rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"></rect>",
  'git-branch': "<line x1=\"6\" x2=\"6\" y1=\"3\" y2=\"15\"></line><circle cx=\"18\" cy=\"6\" r=\"3\"></circle><circle cx=\"6\" cy=\"18\" r=\"3\"></circle><path d=\"M18 9a9 9 0 0 1-9 9\"></path>",
  'chart-column': "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"></path><path d=\"M18 17V9\"></path><path d=\"M13 17V5\"></path><path d=\"M8 17v-3\"></path>",
  'shield': "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path>",
  'globe': "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"></path><path d=\"M2 12h20\"></path>",
  'server': "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"></rect><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"></rect><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line>",
  'smartphone': "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"></rect><path d=\"M12 18h.01\"></path>",
  'layers': "<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\"></path><path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\"></path><path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\"></path>",
  'rocket': "<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\"></path><path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\"></path><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\"></path><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"></path>",
  'circle-check': "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path>",
  'target': "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2\"></circle>",
  'users': "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>",
  'lightbulb': "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"></path><path d=\"M9 18h6\"></path><path d=\"M10 22h4\"></path>",
  'mail': "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"></rect><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"></path>",
  'message-square': "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"></path>",
  'send': "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"></path><path d=\"m21.854 2.147-10.94 10.939\"></path>",
  'menu': '<line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line>',
  'x': '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
};

function Icon({ name, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }}
    />
  );
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const SERVICE_GROUPS = [
  {
    title: 'Data Engineering',
    bar: 'from-blue-400 to-cyan-600',
    hoverBorder: 'hover:border-blue-500/50 hover:shadow-blue-500/20',
    hoverText: 'group-hover:text-blue-400',
    items: [
      { icon: 'database', gradient: 'from-blue-500 to-cyan-500', title: 'Data Pipeline Development', text: 'Design and build robust, scalable data pipelines that efficiently move and transform data across your organization.' },
      { icon: 'cloud', gradient: 'from-cyan-500 to-teal-500', title: 'Cloud Data Infrastructure', text: 'Architect and implement modern cloud-based data infrastructure on AWS, GCP, or Azure for optimal performance and cost.' },
      { icon: 'workflow', gradient: 'from-indigo-500 to-purple-500', title: 'Data Integration', text: 'Seamlessly integrate data from diverse sources into a unified, consistent, and accessible data ecosystem.' },
      { icon: 'git-branch', gradient: 'from-purple-500 to-pink-500', title: 'Data Architecture', text: 'Define comprehensive data strategies and architectures that align with business goals and scale with growth.' },
      { icon: 'chart-column', gradient: 'from-pink-500 to-rose-500', title: 'Analytics & BI Solutions', text: 'Enable data-driven decision making with powerful analytics platforms and business intelligence solutions.' },
      { icon: 'shield', gradient: 'from-emerald-500 to-green-500', title: 'Data Quality & Governance', text: 'Implement data quality frameworks and governance policies to ensure accuracy, security, and compliance.' },
    ],
  },
  {
    title: 'Full Stack Development',
    bar: 'from-orange-400 to-amber-600',
    hoverBorder: 'hover:border-orange-500/50 hover:shadow-orange-500/20',
    hoverText: 'group-hover:text-orange-400',
    items: [
      { icon: 'globe', gradient: 'from-orange-500 to-amber-500', title: 'Web Application Development', text: 'Build modern, responsive web applications using React, Next.js, and other cutting-edge frameworks for exceptional user experiences.' },
      { icon: 'server', gradient: 'from-amber-500 to-yellow-500', title: 'Backend Development', text: 'Create robust, scalable backend systems with Node.js, Python, or Java that power your applications reliably.' },
      { icon: 'smartphone', gradient: 'from-lime-500 to-green-500', title: 'Mobile Development', text: 'Develop cross-platform mobile applications with React Native that deliver native-like performance on iOS and Android.' },
      { icon: 'layers', gradient: 'from-violet-500 to-purple-500', title: 'API Development', text: 'Design and implement RESTful and GraphQL APIs that enable seamless communication between services and applications.' },
      { icon: 'code-xml', gradient: 'from-fuchsia-500 to-pink-500', title: 'Custom Software Solutions', text: 'Deliver tailored software solutions that address your unique business challenges and streamline operations.' },
      { icon: 'rocket', gradient: 'from-red-500 to-orange-500', title: 'DevOps & Deployment', text: 'Implement CI/CD pipelines, containerization, and cloud deployment strategies for reliable and efficient releases.' },
    ],
  },
];

const EXPERTISE_GROUPS = [
  {
    title: 'Data Engineering',
    bar: 'from-cyan-400 to-blue-600',
    heading: 'text-cyan-400',
    check: 'text-cyan-500',
    hoverText: 'hover:text-cyan-400',
    hoverCard: 'hover:border-cyan-500/50 hover:shadow-cyan-500/20',
    categories: [
      { name: 'Cloud Platforms', skills: ['AWS', 'Google Cloud Platform', 'Microsoft Azure', 'Snowflake'] },
      { name: 'Data Processing', skills: ['Apache Spark', 'Apache Kafka', 'Apache Airflow', 'dbt'] },
      { name: 'Databases', skills: ['SQL Server', 'PostgreSQL', 'MongoDB', 'BigQuery'] },
    ],
  },
  {
    title: 'Full-Stack Development',
    bar: 'from-orange-400 to-amber-600',
    heading: 'text-orange-400',
    check: 'text-orange-500',
    hoverText: 'hover:text-orange-400',
    hoverCard: 'hover:border-orange-500/50 hover:shadow-orange-500/20',
    categories: [
      { name: 'Frontend', skills: ['React', 'Next.js', 'TypeScript', 'Angular'] },
      { name: 'Backend', skills: ['C#', 'Python', 'Node.js', 'GraphQL'] },
      { name: 'Mobile & DevOps', skills: ['React Native', 'Docker', 'Kubernetes', 'CI/CD'] },
    ],
  },
];

const VALUES = [
  { icon: 'target', title: 'Precision', text: 'Delivering accurate, reliable solutions with meticulous attention to detail in every line of code.' },
  { icon: 'users', title: 'Partnership', text: 'Building long-term relationships through collaboration, transparency, and trust.' },
  { icon: 'lightbulb', title: 'Innovation', text: 'Leveraging cutting-edge technologies to solve complex data and software challenges.' },
  { icon: 'rocket', title: 'Results', text: 'Focused on tangible outcomes that drive business growth, efficiency, and user satisfaction.' },
];

const WHY_US = [
  { icon: 'mail', gradient: 'from-blue-500 to-cyan-500', title: 'Expert Consultation', text: 'Get personalized advice from experienced consultants and engineers who understand your challenges.' },
  { icon: 'message-square', gradient: 'from-cyan-500 to-teal-500', title: 'Tailored Solutions', text: 'Custom solutions designed specifically for your business needs.' },
  { icon: 'send', gradient: 'from-indigo-500 to-purple-500', title: 'Fast Response', text: 'We typically respond within 24 hours to discuss your project requirements.' },
];

const INPUT_CLASS = 'w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all';

// Light-weight scroll reveal (fade + slide up), similar to the framer-motion effects on the reference site.
function useReveal() {
  React.useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.reveal');
    document.documentElement.classList.add('reveal-ready');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function SectionHeading({ before, highlight, gradient, subtitle }) {
  return (
    <div className="text-center mb-16 reveal">
      <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
        {before} <span className={`text-transparent bg-clip-text bg-gradient-to-r ${gradient}`}>{highlight}</span>
      </h2>
      <p className="text-xl text-gray-400 max-w-3xl mx-auto">{subtitle}</p>
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = React.useState('hero');
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  // `company` is the hidden honeypot expected by /api/contact; `organization` is the visible optional Company field.
  const [form, setForm] = React.useState({ name: '', email: '', organization: '', message: '', company: '' });
  const [sending, setSending] = React.useState(false);
  const [status, setStatus] = React.useState(null); // { type: 'success' | 'error', text }

  useReveal();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const updateField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    const organization = form.organization.trim();
    const payload = {
      name: form.name,
      email: form.email,
      message: organization ? `Company: ${organization}\n\n${form.message}` : form.message,
      company: form.company,
    };
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.ok) {
        setStatus({ type: 'success', text: "Thanks! Your message has been sent — we'll be in touch soon." });
        setForm({ name: '', email: '', organization: '', message: '', company: '' });
      } else {
        setStatus({ type: 'error', text: data.error || 'Something went wrong. Please try again later.' });
      }
    } catch (err) {
      setStatus({ type: 'error', text: 'Something went wrong. Please try again later.' });
    } finally {
      setSending(false);
    }
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navSolid = scrolled || menuOpen;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navSolid ? 'bg-slate-950/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => scrollToSection('hero')} className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">mordevs</button>
            <div className="hidden md:flex items-center space-x-1">
              {NAV_ITEMS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 hover:text-white hover:bg-blue-600/20 ${activeSection === id ? 'text-white' : 'text-gray-300'}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-2" aria-label="Toggle menu">
              <Icon name={menuOpen ? 'x' : 'menu'} className="w-6 h-6" />
            </button>
          </div>
          {menuOpen && (
            <div className="md:hidden pb-4 space-y-1">
              {NAV_ITEMS.map(({ id, label }) => (
                <button key={id} onClick={() => scrollToSection(id)} className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-blue-600/20 rounded-lg transition-all duration-200">{label}</button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <picture>
            <source type="image/webp" srcSet="images/hero-bg-1280.webp 1280w, images/hero-bg.webp 2400w" sizes="100vw" />
            <img
              src="images/hero-bg.jpg"
              srcSet="images/hero-bg-1280.jpg 1280w, images/hero-bg.jpg 2400w"
              sizes="100vw"
              alt="Data Engineering Background"
              fetchpriority="high"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/85 to-blue-950/90"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="space-y-8 hero-in">
            <div className="flex justify-center gap-6 mb-8">
              <div className="p-4 bg-blue-600/20 rounded-xl backdrop-blur-sm"><Icon name="database" className="w-8 h-8 text-blue-400" /></div>
              <div className="p-4 bg-cyan-600/20 rounded-xl backdrop-blur-sm"><Icon name="zap" className="w-8 h-8 text-cyan-400" /></div>
              <div className="p-4 bg-orange-600/20 rounded-xl backdrop-blur-sm"><Icon name="code-xml" className="w-8 h-8 text-orange-400" /></div>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
              Build &amp; Scale Your<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">Digital Solutions</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto">Expert data engineering and full-stack development services to build scalable infrastructure and modern applications that drive business growth</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button onClick={() => scrollToSection('contact')} className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2">
                Get Started
                <Icon name="arrow-right" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => scrollToSection('services')} className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300">Learn More</button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 scroll-hint">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading before="Our" highlight="Services" gradient="from-blue-400 to-cyan-400" subtitle="End-to-end solutions for data engineering and full-stack software development" />
          {SERVICE_GROUPS.map((group, gi) => (
            <div key={group.title} className={gi === 0 ? 'mb-12' : ''}>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 reveal">
                <span className={`w-2 h-8 bg-gradient-to-b ${group.bar} rounded-full`}></span>{group.title}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.items.map((s) => (
                  <div key={s.title} className={`reveal group relative bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 transition-all duration-300 shadow-lg ${group.hoverBorder}`}>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${s.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon name={s.icon} className="w-full h-full text-white" />
                    </div>
                    <h3 className={`text-xl font-bold text-white mb-3 transition-colors ${group.hoverText}`}>{s.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise */}
      <section id="expertise" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 plus-pattern"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading before="Technical" highlight="Expertise" gradient="from-cyan-400 to-blue-400" subtitle="Proficient in cutting-edge technologies and industry best practices" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {EXPERTISE_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 reveal">
                  <span className={`w-2 h-8 bg-gradient-to-b ${group.bar} rounded-full`}></span>{group.title}
                </h3>
                <div className="space-y-6">
                  {group.categories.map((cat) => (
                    <div key={cat.name} className={`reveal bg-slate-950/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 transition-all duration-300 shadow-lg ${group.hoverCard}`}>
                      <h4 className={`text-lg font-semibold mb-4 ${group.heading}`}>{cat.name}</h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {cat.skills.map((skill) => (
                          <li key={skill} className={`flex items-center gap-2 text-gray-300 transition-colors group ${group.hoverText}`}>
                            <Icon name="circle-check" className={`w-4 h-4 group-hover:scale-110 transition-transform flex-shrink-0 ${group.check}`} />
                            <span className="font-medium text-sm">{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading before="About" highlight="mordevs" gradient="from-indigo-400 to-blue-400" subtitle="Your trusted partner in data engineering and full-stack development excellence" />
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 reveal">
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-4">Who We Are</h3>
                <p className="text-gray-300 leading-relaxed mb-4">mordevs is a technology consulting firm specializing in data engineering and full-stack software development. We help organizations unlock the full potential of their data while building modern, scalable applications that deliver exceptional user experiences.</p>
                <p className="text-gray-300 leading-relaxed">With years of experience across industries, we understand the unique challenges of building robust data infrastructure and production-ready software. From startups to enterprises, we deliver end-to-end solutions that are scalable, maintainable, and aligned with business objectives.</p>
              </div>
            </div>
            <div className="space-y-6 reveal">
              <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/20 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/30 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-gray-200 leading-relaxed">To empower organizations with world-class data infrastructure and modern software solutions. We transform raw data into actionable insights and ideas into production-ready applications, enabling data-driven decisions and accelerating business growth.</p>
              </div>
              <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 border border-indigo-500/30 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-4">Our Approach</h3>
                <p className="text-gray-200 leading-relaxed">We believe in building lasting partnerships with our clients. Whether it's designing data pipelines or developing web applications, our collaborative approach ensures solutions are tailored to your needs, maintainable, and designed to evolve with your business.</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-white text-center mb-12 reveal">Our Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((v) => (
                <div key={v.title} className="reveal bg-slate-900/70 backdrop-blur-sm rounded-xl p-6 border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-500/20 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <Icon name={v.icon} className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{v.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading before="Get In" highlight="Touch" gradient="from-cyan-400 to-blue-400" subtitle="Ready to transform your business? Let's discuss how we can help" />
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8 reveal">
              <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-6">Why Work With Us?</h3>
                <div className="space-y-6">
                  {WHY_US.map((w) => (
                    <div key={w.title} className="flex gap-4">
                      <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${w.gradient} rounded-lg flex items-center justify-center`}>
                        <Icon name={w.icon} className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">{w.title}</h4>
                        <p className="text-gray-400">{w.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/30 shadow-xl">
                <p className="text-gray-200 leading-relaxed text-center">
                  <span className="text-white font-semibold">Ready to get started?</span><br />
                  Fill out the form and we'll reach out to schedule a consultation to discuss your project needs.
                </p>
              </div>
            </div>
            <div className="reveal">
              <div className="bg-slate-900/70 backdrop-blur-sm rounded-2xl p-8 border border-slate-800 shadow-xl">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name <span className="text-red-500">*</span></label>
                    <input type="text" id="name" name="name" value={form.name} onChange={updateField} required maxLength={100} className={INPUT_CLASS} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email <span className="text-red-500">*</span></label>
                    <input type="email" id="email" name="email" value={form.email} onChange={updateField} required maxLength={200} className={INPUT_CLASS} placeholder="your@email.com" />
                  </div>
                  <div>
                    <label htmlFor="organization" className="block text-sm font-medium text-gray-300 mb-2">Company (Optional)</label>
                    <input type="text" id="organization" name="organization" value={form.organization} onChange={updateField} maxLength={100} autoComplete="organization" className={INPUT_CLASS} placeholder="Your company" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message <span className="text-red-500">*</span></label>
                    <textarea id="message" name="message" rows="5" value={form.message} onChange={updateField} required minLength={10} maxLength={4800} className={`${INPUT_CLASS} resize-none`} placeholder="Tell us about your project..."></textarea>
                  </div>
                  {/* Honeypot: hidden from people, bots fill it in; /api/contact silently drops those submissions. */}
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
                    <label>Company<input type="text" name="company" value={form.company} onChange={updateField} tabIndex={-1} autoComplete="off" /></label>
                  </div>
                  <button type="submit" disabled={sending} className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    <Icon name="send" className="w-5 h-5" />
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                  {status && (
                    <p role="status" className={status.type === 'success' ? 'text-green-400 font-medium text-center' : 'text-red-400 font-medium text-center'}>{status.text}</p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
        <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-slate-800 relative z-10">
          <div className="text-center text-gray-500">
            <p className="mb-2">© {new Date().getFullYear()} mordevs. All rights reserved.</p>
            <p className="text-sm">Full-stack Software Consulting Services</p>
          </div>
        </footer>
      </section>
    </main>
  );
}
