import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Flame, CheckCircle } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';
import { bounceEnter, slideUp, staggerContainer, staggerItem } from '@/animations/variants';

const sectors = [
  'Health & Longevity', 'Wellness & Medical Tourism', 'Eco Tourism & Cultural Ventures',
  'Concierge & Lifestyle Services', 'Strategic Business & Investor Services',
  'Technology & AI', 'Real Estate & Infrastructure', 'Other',
];

const LaunchVenture = () => {
  const [form, setForm] = useState({
    founderName: '', startupName: '', sector: '', fundingRequired: '',
    equityOffered: '', description: '',
  });
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFileName(e.target.files[0].name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen pt-16" style={{ background: '#0E0A0A' }}>
      <EmberParticles />
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.span variants={staggerItem} className="font-rajdhani text-primary tracking-widest uppercase text-sm inline-block px-4 py-2 bg-primary/10 rounded-full">🔥 Venture Launchpad</motion.span>
          <motion.h1 variants={bounceEnter} className="font-orbitron text-4xl md:text-6xl font-bold text-foreground mt-6 mb-4">
            Bring Your <span className="text-gradient-fire">Vision</span> to Life
          </motion.h1>
          <motion.p variants={staggerItem} className="font-inter text-muted-foreground max-w-lg mx-auto text-lg">
            Submit your venture to the Nexus. Our team evaluates every submission and connects the best with our global investor network.
          </motion.p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="glass-panel-warm rounded-2xl p-12 text-center"
          >
            <motion.div 
              className="w-20 h-20 rounded-full bg-gradient-fire mx-auto mb-6 flex items-center justify-center"
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ rotate: { duration: 2, repeat: Infinity }, scale: { duration: 2, repeat: Infinity } }}
              style={{ boxShadow: '0 0 40px hsla(24, 95%, 53%, 0.4)' }}
            >
              <CheckCircle size={40} className="text-white" />
            </motion.div>
            <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="font-orbitron text-2xl font-bold text-foreground mb-3">Venture Submitted</motion.h2>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="font-inter text-muted-foreground mb-6">
              Your venture <span className="text-primary font-semibold">{form.startupName}</span> has been submitted to the Nexus. Our team will review and contact you within 5 business days.
            </motion.p>
            <motion.button 
              onClick={() => setSubmitted(false)} 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-fire-outline px-8 py-3 rounded-lg"
            >
              Submit Another
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            initial="hidden"
            animate="visible"
            variants={slideUp}
            onSubmit={handleSubmit}
            className="glass-panel-warm rounded-2xl p-8 md:p-10 space-y-6"
            style={{ border: '1px solid hsla(24, 95%, 53%, 0.12)' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Founder Name *</label>
                <input name="founderName" value={form.founderName} onChange={handleChange} required placeholder="Your full name" className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: '1px solid hsla(24, 95%, 53%, 0.15)' }} onFocus={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.5)'; e.target.style.boxShadow = '0 0 15px hsla(24, 95%, 53%, 0.1)'; }} onBlur={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.15)'; e.target.style.boxShadow = 'none'; }} />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Startup Name *</label>
                <input name="startupName" value={form.startupName} onChange={handleChange} required placeholder="Your company name" className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: '1px solid hsla(24, 95%, 53%, 0.15)' }} onFocus={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.5)'; e.target.style.boxShadow = '0 0 15px hsla(24, 95%, 53%, 0.1)'; }} onBlur={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.15)'; e.target.style.boxShadow = 'none'; }} />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Sector *</label>
                <select name="sector" value={form.sector} onChange={handleChange} required className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground outline-none transition-all appearance-none cursor-pointer" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: '1px solid hsla(24, 95%, 53%, 0.15)' }}>
                  <option value="">Select sector</option>
                  {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Funding Required (USD) *</label>
                <input name="fundingRequired" value={form.fundingRequired} onChange={handleChange} required placeholder="e.g. 5,000,000" className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: '1px solid hsla(24, 95%, 53%, 0.15)' }} onFocus={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.5)'; e.target.style.boxShadow = '0 0 15px hsla(24, 95%, 53%, 0.1)'; }} onBlur={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.15)'; e.target.style.boxShadow = 'none'; }} />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Equity Offered (%) *</label>
                <input name="equityOffered" value={form.equityOffered} onChange={handleChange} required placeholder="e.g. 15" className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: '1px solid hsla(24, 95%, 53%, 0.15)' }} onFocus={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.5)'; e.target.style.boxShadow = '0 0 15px hsla(24, 95%, 53%, 0.1)'; }} onBlur={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.15)'; e.target.style.boxShadow = 'none'; }} />
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
              <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Pitch Deck</label>
              <div onClick={() => fileRef.current?.click()} className="w-full px-4 py-3 rounded-lg font-inter text-sm cursor-pointer flex items-center gap-3 transition-all" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: fileName ? '1px solid hsla(24, 95%, 53%, 0.5)' : '1px dashed hsla(24, 95%, 53%, 0.3)' }}>
                <Upload size={16} className="text-primary flex-shrink-0" />
                <span className={fileName ? 'text-primary font-bold' : 'text-muted-foreground'}>{fileName || 'Upload PDF / PPT'}</span>
              </div>
              <input ref={fileRef} type="file" className="hidden" accept=".pdf,.ppt,.pptx" onChange={handleFile} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <label className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Venture Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={5} placeholder="Describe your venture, the problem you solve, traction, and why now..." className="w-full px-4 py-3 rounded-lg font-inter text-sm text-foreground placeholder-muted-foreground outline-none transition-all resize-none" style={{ background: 'hsla(0, 15%, 10%, 0.8)', border: '1px solid hsla(24, 95%, 53%, 0.15)' }} onFocus={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.5)'; e.target.style.boxShadow = '0 0 15px hsla(24, 95%, 53%, 0.1)'; }} onBlur={e => { e.target.style.border = '1px solid hsla(24, 95%, 53%, 0.15)'; e.target.style.boxShadow = 'none'; }} />
            </motion.div>
            <motion.button type="submit" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-fire w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-white flex items-center justify-center gap-2">
              <Flame size={16} /> <span>Launch into the Nexus</span>
            </motion.button>
          </motion.form>
        )}
      </div>
    </div>
  );
};

export default LaunchVenture;
