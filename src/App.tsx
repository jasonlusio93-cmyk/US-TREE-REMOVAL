/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TreeDeciduous, 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  ShieldCheck, 
  Zap, 
  Scissors, 
  Trash2, 
  Menu, 
  X,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Tree Removal",
    description: "Safe and efficient removal of trees of any size, including hazardous or dead trees.",
    icon: <Trash2 className="w-6 h-6" />,
  },
  {
    title: "Tree Trimming",
    description: "Expert pruning to enhance tree health, safety, and aesthetic appeal.",
    icon: <Scissors className="w-6 h-6" />,
  },
  {
    title: "Shrub Trimming",
    description: "Professional shaping and maintenance of shrubs and hedges for a manicured look.",
    icon: <TreeDeciduous className="w-6 h-6" />,
  },
  {
    title: "Stump Grinding",
    description: "Complete removal of unsightly stumps to clear your land for new growth.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Emergency Services",
    description: "24/7 rapid response for storm damage and hazardous tree situations.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="bg-emerald-600 p-2 rounded-lg">
                <TreeDeciduous className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-emerald-900 uppercase">US Tree Removal</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('about')} className="text-stone-600 hover:text-emerald-600 font-medium transition-colors">About</button>
              <button onClick={() => scrollToSection('services')} className="text-stone-600 hover:text-emerald-600 font-medium transition-colors">Services</button>
              <button onClick={() => scrollToSection('contact')} className="text-stone-600 hover:text-emerald-600 font-medium transition-colors">Contact</button>
              <a href="tel:+13139364140" className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                <Phone className="w-4 h-4" />
                (313) 936-4140
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-stone-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-stone-200 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                <button onClick={() => scrollToSection('about')} className="block w-full text-left text-lg font-medium text-stone-600">About</button>
                <button onClick={() => scrollToSection('services')} className="block w-full text-left text-lg font-medium text-stone-600">Services</button>
                <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-lg font-medium text-stone-600">Contact</button>
                <a href="tel:+13139364140" className="block w-full text-center bg-emerald-600 text-white py-3 rounded-xl font-bold">
                  Call Now: (313) 936-4140
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Beautiful forest landscape" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-50/50 to-stone-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-6"
            >
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-stone-600 font-semibold">5.0 Rated Expert Service</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold text-stone-900 leading-[1.1] mb-8"
            >
              Expert Tree Removal & <span className="text-emerald-700 italic">Trimming</span> Services in Dearborn
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-stone-600 mb-10 leading-relaxed"
            >
              Locally owned and operated. We provide safe, professional, and affordable tree care solutions for residential and commercial properties.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl hover:shadow-emerald-200/50 flex items-center justify-center gap-2 group"
              >
                Get a Free Estimate
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="tel:+13139364140"
                className="bg-white text-stone-900 border-2 border-stone-200 px-8 py-4 rounded-2xl font-bold text-lg hover:border-emerald-600 hover:text-emerald-600 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                (313) 936-4140
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <section className="bg-emerald-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">100%</div>
              <div className="text-emerald-200 text-sm uppercase tracking-widest font-semibold">Safety Record</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">5.0</div>
              <div className="text-emerald-200 text-sm uppercase tracking-widest font-semibold">Star Rating</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-emerald-200 text-sm uppercase tracking-widest font-semibold">Emergency Care</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-white">Local</div>
              <div className="text-emerald-200 text-sm uppercase tracking-widest font-semibold">Owned & Operated</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=1000" 
                alt="Tree removal professional at work" 
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-emerald-100 rounded-3xl -z-0" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">About US Tree Removal</h2>
              <h3 className="text-4xl font-bold text-stone-900 mb-6">Your Trusted Partner in Landscape Maintenance</h3>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                At US Tree Removal, we pride ourselves on being Dearborn's premier tree care specialists. Our mission is simple: to provide the highest quality tree services while ensuring the safety of your property and our team.
              </p>
              <div className="space-y-4">
                {[
                  "Honesty & Transparent Pricing",
                  "Safety-First Approach",
                  "5-Star Quality Workmanship",
                  "Fully Licensed & Insured",
                  "Locally Owned & Community Focused"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-emerald-600 w-6 h-6 flex-shrink-0" />
                    <span className="text-stone-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">Our Expertise</h2>
          <h3 className="text-4xl font-bold text-stone-900">Comprehensive Tree Care Solutions</h3>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-stone-100"
              >
                <div className="bg-emerald-50 text-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-stone-900 mb-4">{service.title}</h4>
                <p className="text-stone-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-stone-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="p-12 lg:p-20 lg:w-1/2">
              <h2 className="text-4xl font-bold text-white mb-8">Get Your Free Estimate Today</h2>
              <p className="text-stone-400 text-lg mb-12">
                Ready to transform your landscape? Contact us for a no-obligation quote. We're here to help with all your tree care needs.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="bg-emerald-600/20 p-3 rounded-xl">
                    <Phone className="text-emerald-500 w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-stone-400 text-sm uppercase tracking-widest mb-1">Call Us</div>
                    <a href="tel:+13139364140" className="text-2xl font-bold text-white hover:text-emerald-500 transition-colors">+1 (313) 936-4140</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-emerald-600/20 p-3 rounded-xl">
                    <MapPin className="text-emerald-500 w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-stone-400 text-sm uppercase tracking-widest mb-1">Our Location</div>
                    <div className="text-xl font-bold text-white">14349 W Warren Ave,<br />Dearborn, MI 48126</div>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-emerald-600/20 p-3 rounded-xl">
                    <Clock className="text-emerald-500 w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-stone-400 text-sm uppercase tracking-widest mb-1">Business Hours</div>
                    <div className="text-white font-medium">
                      Mon-Fri: 8:00 am - 6:00 pm<br />
                      Sat-Sun: 8:00 am - 4:00 pm
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-stone-800 p-12 lg:p-20 lg:w-1/2">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-stone-300 text-sm font-medium">Full Name</label>
                    <input type="text" className="w-full bg-stone-700 border-none rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-stone-300 text-sm font-medium">Phone Number</label>
                    <input type="tel" className="w-full bg-stone-700 border-none rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="(313) 000-0000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-stone-300 text-sm font-medium">Service Needed</label>
                  <select className="w-full bg-stone-700 border-none rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none appearance-none">
                    <option>Tree Removal</option>
                    <option>Tree Trimming</option>
                    <option>Shrub Trimming</option>
                    <option>Stump Grinding</option>
                    <option>Emergency Service</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-stone-300 text-sm font-medium">Message</label>
                  <textarea rows={4} className="w-full bg-stone-700 border-none rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none resize-none" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/20">
                  Send Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-50 py-12 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-1.5 rounded-md">
                <TreeDeciduous className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-emerald-900 uppercase">US Tree Removal</span>
            </div>
            <div className="text-stone-500 text-sm">
              © {new Date().getFullYear()} US Tree Removal. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-stone-400 hover:text-emerald-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-stone-400 hover:text-emerald-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
