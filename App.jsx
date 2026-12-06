function App() {
  const [activeSection, setActiveSection] = React.useState('home');
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '', company: '' });
  const [sending, setSending] = React.useState(false);
  const [status, setStatus] = React.useState(null); // { type: 'success' | 'error', text }

  const updateField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.ok) {
        setStatus({ type: 'success', text: "Thanks! Your message has been sent — I'll be in touch soon." });
        setForm({ name: '', email: '', message: '', company: '' });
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

  const navItems = [['home','Home'],['services','Services'],['expertise','Expertise'],['about','About'],['contact','Contact']];

  const services = [
    ['fa-database','Data Pipeline Development','Design and implement robust ETL/ELT pipelines for efficient data processing and transformation at scale.'],
    ['fa-cloud','Cloud Data Architecture','Build scalable cloud-native data solutions on AWS, Azure, or GCP with best practices and cost optimization.'],
    ['fa-chart-line','Analytics & BI Solutions','Create data warehouses and analytics platforms that enable data-driven decision making across your organization.'],
    ['fa-stream','Real-time Data Streaming','Implement streaming architectures using Kafka, Spark, and other technologies for real-time insights.'],
    ['fa-cogs','Data Infrastructure Optimization','Audit and optimize existing data systems for performance, reliability, and cost-effectiveness.'],
    ['fa-graduation-cap','Training & Mentorship','Upskill your team with hands-on training in modern data engineering practices and tools.'],
  ];

  const expertise = [
    ['fa-cloud','Cloud Platforms','blue',['AWS','Azure','Google Cloud','Snowflake','Databricks']],
    ['fa-code','Programming Languages','green',['Python','SQL','Scala','Java','Bash']],
    ['fa-tools','Data Tools & Frameworks','purple',['Apache Spark','Kafka','Airflow','dbt','Flink']],
    ['fa-database','Databases & Storage','orange',['PostgreSQL','MongoDB','Redis','S3','Delta Lake']],
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="font-bold text-xl text-gray-800">mordevs</span>
            </div>
            <div className="hidden md:flex space-x-8">
              {navItems.map(([id, label]) => (
                <button key={id} onClick={() => scrollToSection(id)} className="text-gray-700 hover:text-blue-600 font-medium">{label}</button>
              ))}
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
              <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-2xl text-gray-700`}></i>
            </button>
          </div>
          {menuOpen && (
            <div className="md:hidden pb-4">
              {navItems.map(([id, label]) => (
                <button key={id} onClick={() => scrollToSection(id)} className="block py-2 text-gray-700 hover:text-blue-600">{label}</button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="pt-24 pb-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Data Engineering Excellence</h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">Transform Your Data Infrastructure with Expert Consulting</p>
            <p className="text-lg mb-10 text-blue-50 max-w-3xl mx-auto">
              Specializing in scalable data pipelines, cloud architecture, and analytics solutions that drive business value
            </p>
            <button onClick={() => scrollToSection('contact')} className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition">Get Started</button>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Services</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Comprehensive data engineering solutions tailored to your needs</p>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map(([icon, title, desc]) => (
              <div key={title} className="bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-xl transition">
                <div className="text-blue-600 text-4xl mb-4"><i className={`fas ${icon}`}></i></div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{title}</h3>
                <p className="text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Technical Expertise</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Proficient in modern data engineering technologies and frameworks</p>
          <div className="grid md:grid-cols-2 gap-8">
            {expertise.map(([icon, title, color, tags]) => (
              <div key={title} className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
                  <i className={`fas ${icon} text-blue-600 mr-3`}></i>{title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {tags.map((t) => (
                    <span key={t} className={`bg-${color}-100 text-${color}-800 px-4 py-2 rounded-full`}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">About</h2>
          <div className="bg-gray-50 p-8 rounded-lg shadow-md">
            <p className="text-lg text-gray-700 mb-6">With over a decade of experience in data engineering, I help organizations build robust, scalable data infrastructure that powers their analytics and machine learning initiatives.</p>
            <p className="text-lg text-gray-700 mb-6">My approach combines technical excellence with business acumen, ensuring that data solutions not only work well technically but also deliver measurable business value.</p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[['10+','Years Experience'],['50+','Projects Completed'],['100%','Client Satisfaction']].map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{n}</div>
                  <div className="text-gray-600">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Get In Touch</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Let's discuss how I can help transform your data infrastructure</p>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Name</label>
                <input type="text" name="name" value={form.name} onChange={updateField} required maxLength={100} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email</label>
                <input type="email" name="email" value={form.email} onChange={updateField} required maxLength={200} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" placeholder="your.email@example.com" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Project Details</label>
                <textarea rows="5" name="message" value={form.message} onChange={updateField} required minLength={10} maxLength={5000} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" placeholder="Tell me about your project..."></textarea>
              </div>
              <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}>
                <label>Company<input type="text" name="company" value={form.company} onChange={updateField} tabIndex={-1} autoComplete="off" /></label>
              </div>
              <button type="submit" disabled={sending} className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed">{sending ? 'Sending...' : 'Send Message'}</button>
              {status && (
                <p role="status" className={status.type === 'success' ? 'text-green-600 font-medium text-center' : 'text-red-600 font-medium text-center'}>{status.text}</p>
              )}
            </form>
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex justify-center space-x-6">
                <a href="#" className="text-gray-600 hover:text-blue-600 text-2xl"><i className="fab fa-linkedin"></i></a>
                <a href="#" className="text-gray-600 hover:text-blue-600 text-2xl"><i className="fab fa-github"></i></a>
                <a href="#" className="text-gray-600 hover:text-blue-600 text-2xl"><i className="fas fa-envelope"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>© 2025 mordevs. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
