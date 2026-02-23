import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Globe, ChevronDown, CheckCircle, Send } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';
import { slideInLeft, slideInRight, staggerContainer, expandHeight, staggerItem } from '@/animations/variants';

const faqs = [
  {
    q: 'How do I start investing through Harley Concierge Nexus?',
    a: 'Begin by selecting a membership tier that suits your investment goals. Once onboarded, you\'ll gain access to our deal flow, investor network, and venture introductions based on your membership level.',
  },
  {
    q: 'What is the minimum investment amount?',
    a: 'Minimum investments vary by venture. Most opportunities start from $25,000, with some exclusive deals requiring $100,000+. Our advisors will guide you to the right fit for your portfolio.',
  },
  {
    q: 'How are ventures vetted before appearing on the platform?',
    a: 'All ventures undergo a rigorous 5-stage due diligence process: financial audit, legal review, market validation, team assessment, and risk scoring. Less than 8% of applicants are accepted.',
  },
  {
    q: 'Can I invest as a corporate entity or fund?',
    a: 'Yes. We work with family offices, PE firms, sovereign wealth funds, and corporate venture arms. Contact our team for bespoke institutional arrangements.',
  },
  {
    q: 'What are the typical returns across your portfolio sectors?',
    a: 'Historically our portfolio has averaged 18–34% annualized returns across sectors, with healthcare and concierge services performing strongest. Past performance does not guarantee future results.',
  },
  {
    q: 'Are the investment opportunities available globally?',
    a: 'Yes. We operate across 42 countries with ventures in 5 continents. Certain deals may have geographic restrictions based on regulatory requirements.',
  },
];

const ConnectPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    background: 'hsla(0, 15%, 10%, 0.8)',
    border: '1px solid hsla(260, 80%, 55%, 0.15)',
  };
  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.border = '1px solid hsla(260, 80%, 55%, 0.5)';
    e.target.style.boxShadow = '0 0 15px hsla(260, 80%, 55%, 0.1)';
  };
  const inputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.border = '1px solid hsla(260, 80%, 55%, 0.15)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div className="relative min-h-screen pt-16" style={{ background: '#0E0A0A' }}>
      <EmberParticles />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={staggerItem} className="font-rajdhani tracking-widest uppercase text-sm inline-block px-4 py-2 rounded-full" style={{ background: 'hsla(260, 80%, 55%, 0.1)', color: 'hsl(260, 80%, 65%)' }}>📧 Get in Touch</motion.span>
          <motion.h1 variants={staggerItem} className="font-orbitron text-4xl md:text-6xl font-bold text-foreground mt-6 mb-4">
            Connect to the <span className="text-gradient-amethyst">Nexus</span>
          </motion.h1>
          <motion.p variants={staggerItem} className="font-inter text-muted-foreground max-w-xl mx-auto text-lg">
            Our concierge team is available 24/7 for investment inquiries, partnership discussions, and venture submissions.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-20">
          {/* Contact Info */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInLeft}
            className="lg:col-span-2 space-y-5"
          >
            {[
              { icon: Mail, title: 'General Inquiries', email: 'info@harleyconcierge.com' },
              { icon: Phone, title: 'Helpdesk Support', email: 'helpdesk@harleyconcierge.com' },
              { icon: Globe, title: 'Global Offices', email: 'Dubai · Singapore · London · Mumbai · Monaco' }
            ].map((contact, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass-panel-amethyst rounded-2xl p-6 group cursor-pointer"
              >
                <motion.div 
                  className="w-10 h-10 rounded-lg bg-gradient-amethyst flex items-center justify-center mb-4"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <contact.icon size={18} className="text-white" />
                </motion.div>
                <h3 className="font-rajdhani text-sm tracking-widest uppercase text-muted-foreground mb-1">{contact.title}</h3>
                <a href={contact.title === 'Global Offices' ? '#' : `mailto:${contact.email}`} className="font-inter text-foreground hover:text-primary transition-colors block group-hover:font-bold">
                  {contact.email}
                </a>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="glass-panel-amethyst rounded-2xl p-12 h-full flex flex-col items-center justify-center text-center">
                <div
                  className="w-16 h-16 rounded-full bg-gradient-amethyst flex items-center justify-center mb-5"
                  style={{ boxShadow: '0 0 30px hsla(260, 80%, 55%, 0.4)' }}
                >
                  <CheckCircle size={32} className="text-white" />
                </div>
                <h2 className="font-orbitron text-xl font-bold text-foreground mb-3">Message Sent</h2>
                <p className="font-inter text-muted-foreground mb-6 max-w-sm">
                  Thank you for reaching out. Our concierge team will respond within 24 hours.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-amethyst-outline px-6 py-3 rounded-lg">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-panel-amethyst rounded-2xl p-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Name</label>
                    <input
                      name="name" value={form.name} onChange={handleChange} required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all group-hover:border-primary/50"
                      style={inputStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </motion.div>
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                    <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Email</label>
                    <input
                      name="email" value={form.email} onChange={handleChange} required type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all"
                      style={inputStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </motion.div>
                </div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Subject</label>
                  <input
                    name="subject" value={form.subject} onChange={handleChange}
                    placeholder="Investment inquiry, partnership, venture submission..."
                    className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all"
                    style={inputStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                  <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Message</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} required
                    rows={6}
                    placeholder="Tell us about your investment goals or how we can help..."
                    className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all resize-none"
                    style={inputStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
                </motion.div>
                <motion.button
                  type="submit"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-amethyst w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-white flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send size={16} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl font-bold text-foreground mb-10 text-center"
          >
            Frequently <span className="text-gradient-amethyst">Asked Questions</span>
          </motion.h2>
          <div className="space-y-3 max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-panel-amethyst rounded-xl overflow-hidden group"
                style={{ border: `1px solid ${openFaq === i ? 'hsla(260,80%,55%,0.3)' : 'hsla(260,80%,55%,0.1)'}` }}
              >
                <motion.button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  whileHover={{ backgroundColor: 'rgba(168, 85, 247, 0.03)' }}
                  className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors"
                >
                  <span className="font-rajdhani text-base font-bold text-foreground pr-4 group-hover:text-primary transition-colors">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0, scale: openFaq === i ? 1.2 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={18} className={openFaq === i ? 'text-primary' : 'text-muted-foreground'} />
                  </motion.div>
                </motion.button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <motion.div
                        className="px-6 pb-5 font-inter text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors"
                        style={{ borderTop: '1px solid hsla(260,80%,55%,0.1)' }}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <div className="pt-4">{faq.a}</div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConnectPage;
