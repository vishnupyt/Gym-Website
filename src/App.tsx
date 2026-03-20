/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dumbbell, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  Users,
  Trophy,
  Zap,
  MessageSquare
} from 'lucide-react';

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const CLASSES = [
  { name: 'HIIT Training', time: 'Mon, Wed, Fri', instructor: 'Sarah J.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800' },
  { name: 'Power Lifting', time: 'Tue, Thu, Sat', instructor: 'Mike R.', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800' },
  { name: 'Yoga Flow', time: 'Daily', instructor: 'Elena K.', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800' },
];

const PLANS = [
  { name: 'Starter', price: '29', features: ['Access to gym floor', 'Locker room access', '1 Personal training session'] },
  { name: 'Pro', price: '59', features: ['Unlimited classes', '24/7 Access', 'Monthly body scan', 'Guest passes'], popular: true },
  { name: 'Elite', price: '99', features: ['Private coaching', 'Nutrition plan', 'Recovery spa access', 'Free apparel'] },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
              <Dumbbell className="text-white w-6 h-6" />
            </div>
            <span className="font-display text-2xl font-black tracking-tighter italic uppercase">Iron Pulse</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
            <a href="#home" className="hover:text-orange-500 transition-colors">Home</a>
            <a href="#classes" className="hover:text-orange-500 transition-colors">Classes</a>
            <a href="#pricing" className="hover:text-orange-500 transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a>
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-full transition-all hover:scale-105 active:scale-95">
              Join Now
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-zinc-950 flex flex-col items-center justify-center md:hidden"
          >
            <div className="flex flex-col gap-8 text-4xl font-display font-black uppercase italic text-center">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-500 transition-colors">Home</a>
              <a href="#classes" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-500 transition-colors">Classes</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-500 transition-colors">Pricing</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-500 transition-colors">Contact</a>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 bg-orange-600 text-white px-10 py-4 rounded-full text-lg"
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-40"
            alt="Gym Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1 bg-orange-600/20 text-orange-500 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 border border-orange-500/30">
              The Ultimate Fitness Destination
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-black italic uppercase leading-[0.9] tracking-tighter mb-8">
              Push Your <br />
              <span className="text-orange-600">Limits</span> Further
            </h1>
            <p className="max-w-xl text-zinc-400 text-base md:text-lg mb-10 leading-relaxed">
              Experience world-class training facilities, expert coaches, and a community that drives you to be your absolute best. Your transformation starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 md:px-10 py-4 rounded-full font-bold text-base md:text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 group">
                Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-white/20 hover:bg-white/5 text-white px-8 md:px-10 py-4 rounded-full font-bold text-base md:text-lg transition-all">
                View Classes
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-0 right-0 px-6 lg:px-0 lg:left-auto lg:right-6 flex overflow-x-auto lg:overflow-visible no-scrollbar gap-8 lg:gap-12 pb-4 lg:pb-0">
          {[
            { label: 'Members', value: '2k+', icon: Users },
            { label: 'Trainers', value: '25+', icon: Trophy },
            { label: 'Programs', value: '15+', icon: Zap },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-4 shrink-0"
            >
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-orange-500" />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-display font-black italic uppercase">{stat.value}</div>
                <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-20 md:py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-8">
            <div>
              <h2 className="font-display text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">
                Our <span className="text-orange-600">Classes</span>
              </h2>
              <p className="text-zinc-500 max-w-md text-sm md:text-base">
                From high-intensity cardio to mindful recovery, we have a program tailored for every goal.
              </p>
            </div>
            <button className="text-orange-500 font-bold uppercase tracking-widest text-xs md:text-sm flex items-center gap-2 hover:gap-4 transition-all self-start md:self-auto">
              View Full Schedule <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {CLASSES.map((cls, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={cls.image} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt={cls.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute bottom-0 p-8 w-full">
                  <div className="flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">
                    <Clock className="w-3 h-3" /> {cls.time}
                  </div>
                  <h3 className="text-2xl font-display font-bold uppercase italic mb-1">{cls.name}</h3>
                  <p className="text-zinc-400 text-sm">with {cls.instructor}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 md:py-32 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-12 md:mb-20">
          <h2 className="font-display text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4">
            Choose Your <span className="text-orange-600">Plan</span>
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto text-sm md:text-base">
            Transparent pricing for every fitness level. No hidden fees, just pure results.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PLANS.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 md:p-10 rounded-3xl border ${plan.popular ? 'bg-orange-600 border-orange-500' : 'bg-zinc-950 border-white/5'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-orange-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold uppercase tracking-widest mb-6">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-display font-black italic">$</span>
                <span className="text-6xl font-display font-black italic">{plan.price}</span>
                <span className="text-zinc-500 font-medium">/mo</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className={`w-5 h-5 ${plan.popular ? 'text-white' : 'text-orange-500'}`} />
                    <span className={plan.popular ? 'text-white/90' : 'text-zinc-400'}>{feat}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-white text-orange-600 hover:bg-zinc-100' : 'bg-orange-600 text-white hover:bg-orange-700'}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
            <div>
              <h2 className="font-display text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-6 md:mb-8">
                Get In <span className="text-orange-600">Touch</span>
              </h2>
              <p className="text-zinc-500 mb-10 md:mb-12 text-base md:text-lg">
                Have questions about our memberships or classes? Our team is here to help you start your journey.
              </p>

              <div className="space-y-6 md:space-y-8">
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                    <MapPin className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest mb-1">Location</div>
                    <div className="font-bold text-sm md:text-base">123 Fitness Ave, Muscle City, MC 54321</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                    <Phone className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest mb-1">Phone</div>
                    <div className="font-bold text-sm md:text-base">+1 (555) 000-IRON</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 shrink-0">
                    <Mail className="text-orange-500 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest mb-1">Email</div>
                    <div className="font-bold text-sm md:text-base">hello@ironpulse.gym</div>
                  </div>
                </div>
                <a 
                  href="https://wa.me/15550004766" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 md:gap-6 group"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-green-600/20 group-hover:border-green-500/50 transition-all shrink-0">
                    <WhatsAppIcon className="text-green-500 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest mb-1">WhatsApp</div>
                    <div className="font-bold text-sm md:text-base group-hover:text-green-500 transition-colors">Chat with us now</div>
                  </div>
                </a>
              </div>

              <div className="mt-12 flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:bg-orange-600 hover:border-orange-600 transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900/50 p-8 md:p-12 rounded-[40px] border border-white/5">
              {formStatus === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-display font-bold uppercase italic mb-4">Message Sent!</h3>
                  <p className="text-zinc-400 mb-8">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="text-orange-500 font-bold uppercase tracking-widest text-sm"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-zinc-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-orange-600 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-zinc-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-orange-600 transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Subject</label>
                    <select className="w-full bg-zinc-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-orange-600 transition-colors appearance-none">
                      <option>Membership Inquiry</option>
                      <option>Personal Training</option>
                      <option>Class Schedule</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Your Message</label>
                    <textarea 
                      required
                      rows={5}
                      placeholder="How can we help you?"
                      className="w-full bg-zinc-950 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-orange-600 transition-colors resize-none"
                    ></textarea>
                  </div>
                  <button 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white py-5 rounded-2xl font-bold text-lg transition-all active:scale-[0.98]"
                  >
                    {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded flex items-center justify-center">
              <Dumbbell className="text-white w-5 h-5" />
            </div>
            <span className="font-display text-xl font-black tracking-tighter italic uppercase">Iron Pulse</span>
          </div>
          <p className="text-zinc-600 text-sm">
            © 2026 Iron Pulse Gym. All rights reserved. Built for champions.
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/15550004766"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 w-14 h-14 md:w-16 md:h-16 bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-600/40 hover:bg-green-500 transition-colors"
      >
        <WhatsAppIcon className="w-7 h-7 md:w-8 md:h-8" />
        <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 flex h-4 w-4 md:h-5 md:w-5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 md:h-5 md:w-5 bg-green-500 border-2 border-zinc-950"></span>
        </span>
      </motion.a>
    </div>
  );
}
