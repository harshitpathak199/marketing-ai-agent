/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Target, 
  PenTool, 
  TrendingUp, 
  MessageSquare, 
  BarChart3, 
  Zap,
  CheckCircle2,
  Star,
  Play,
  ChevronRight,
  Instagram,
  Twitter,
  Linkedin,
  Facebook
} from 'lucide-react';
import { motion, useInView, useAnimation } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-md' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-purple to-pink-accent rounded-lg flex items-center justify-center">
            <Zap className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-display font-extrabold tracking-tighter ${isScrolled ? 'gradient-text' : 'text-white'}`}>AdmAI</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Home', 'Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className={`font-medium transition-colors ${isScrolled ? 'text-dark-bg hover:text-primary-purple' : 'text-white/80 hover:text-white'}`}
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <button className="btn-gradient">Get Started Free</button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-dark-bg" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-dark-bg' : 'text-white'} /> : <Menu className={isScrolled ? 'text-dark-bg' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {['Home', 'Features', 'How It Works', 'Pricing', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-dark-bg font-semibold text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="btn-gradient w-full mt-2">Get Started Free</button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-to-br from-deep-purple via-primary-purple to-dark-bg flex items-center">
      {/* Decorative Shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pink-accent/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-primary-purple/30 rounded-full blur-3xl animate-pulse"></div>
      
      {/* Floating Hexagons */}
      <div className="absolute top-40 right-[10%] opacity-20 hidden lg:block">
        <svg width="100" height="100" viewBox="0 0 100 100" className="animate-float">
          <path d="M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z" fill="white" />
        </svg>
      </div>
      <div className="absolute bottom-40 left-[5%] opacity-10 hidden lg:block">
        <svg width="60" height="60" viewBox="0 0 100 100" className="animate-float" style={{ animationDelay: '2s' }}>
          <path d="M50 0 L93.3 25 L93.3 75 L50 100 L6.7 75 L6.7 25 Z" fill="white" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl text-white leading-[1.1] mb-6">
            We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-200">AI Campaigns</span> That Actually Win
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-lg leading-relaxed">
            Stop guessing. Start growing. AdmAI uses advanced neural networks to automate your entire marketing funnel—from creative copy to budget optimization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-gradient flex items-center justify-center gap-2">
              Generate Campaign Free <ArrowRight className="w-5 h-5" />
            </button>
            <button className="btn-outline flex items-center justify-center gap-2">
              <Play className="w-5 h-5 fill-current" /> Watch Demo
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Mockup Illustration */}
          <div className="relative z-10 animate-float">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="h-4 w-32 bg-white/20 rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { label: 'CTR', val: '3.2%', color: 'text-emerald-400' },
                  { label: 'ROAS', val: '4.1x', color: 'text-pink-400' },
                  { label: 'Leads', val: '47', color: 'text-blue-400' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-3 border border-white/10">
                    <p className="text-[10px] uppercase tracking-wider text-white/50 mb-1">{stat.label}</p>
                    <p className={`text-xl font-bold ${stat.color}`}>{stat.val}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="h-32 bg-white/5 rounded-xl border border-white/10 flex items-end p-4 gap-2">
                  {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-primary-purple to-pink-accent rounded-t-sm" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/10"></div>
                    <div className="space-y-1">
                      <div className="h-2 w-16 bg-white/20 rounded-full"></div>
                      <div className="h-2 w-10 bg-white/10 rounded-full"></div>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full">OPTIMIZED</div>
                </div>
              </div>
            </div>
          </div>

          {/* Background elements for mockup */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-accent/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-purple/30 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

const Counter = ({ value, label, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value.replace(/[^0-9]/g, ''));
      if (start === end) return;

      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center px-8 py-4 border-r border-gray-100 last:border-0">
      <h3 className="text-4xl font-display font-extrabold gradient-text mb-2">
        {value.startsWith('₹') ? '₹' : ''}{count.toLocaleString()}{suffix}
      </h3>
      <p className="text-gray-500 font-medium">{label}</p>
    </div>
  );
};

const StatsBar = () => {
  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        <Counter value="10000" suffix="+" label="Campaigns" />
        <Counter value="₹20000000" label="Ad Spend Managed" />
        <Counter value="4" suffix=".2x" label="Average ROAS" />
        <Counter value="93" suffix="%" label="Client Retention" />
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: <Target className="text-primary-purple" />, title: "AI Audience Targeting", desc: "Find your perfect customers using neural network behavior analysis.", color: "bg-purple-100" },
    { icon: <PenTool className="text-pink-accent" />, title: "Auto Content Generation", desc: "High-converting ad copy and creatives generated in seconds.", color: "bg-pink-100" },
    { icon: <TrendingUp className="text-violet-500" />, title: "Smart Budget Optimizer", desc: "Shift budgets in real-time to the best-performing channels.", color: "bg-violet-100" },
    { icon: <MessageSquare className="text-blue-500" />, title: "WhatsApp Automation", desc: "Nurture leads and close sales automatically on WhatsApp.", color: "bg-blue-100" },
    { icon: <BarChart3 className="text-orange-500" />, title: "Real-Time Analytics", desc: "Deep insights into every rupee spent across all platforms.", color: "bg-orange-100" },
    { icon: <Zap className="text-emerald-500" />, title: "A/B Testing Engine", desc: "Continuous testing of thousands of variants simultaneously.", color: "bg-emerald-100" },
  ];

  return (
    <section id="features" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Everything Your <span className="gradient-text">Marketing Needs</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">We've automated the boring stuff so you can focus on scaling your business.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-card-bg border border-gray-100 card-shadow"
            >
              <div className={`w-14 h-14 ${f.color} rounded-xl flex items-center justify-center mb-6`}>
                {React.cloneElement(f.icon as React.ReactElement, { className: "w-7 h-7" })}
              </div>
              <h3 className="text-xl font-bold mb-4 text-dark-bg">{f.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{f.desc}</p>
              <a href="#" className="text-primary-purple font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { title: "Describe Your Goal", desc: "Tell the AI what you want to achieve in plain English.", icon: "1" },
    { title: "AI Builds Strategy", desc: "Our models analyze millions of data points to build your plan.", icon: "2" },
    { title: "Campaigns Go Live", desc: "One-click deployment to Meta, Google, and WhatsApp.", icon: "3" },
    { title: "AI Optimizes Daily", desc: "24/7 monitoring and tweaking for maximum ROI.", icon: "4" },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-[#F5F3FF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl mb-4">How <span className="gradient-text">AdmAI Works</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Four simple steps to marketing excellence.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 border-t-2 border-dashed border-primary-purple/30 z-0"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg border-4 border-primary-purple/10">
                  <span className="text-3xl font-display font-extrabold gradient-text">{s.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-dark-bg">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const DemoSection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-dark-bg to-deep-purple relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-purple rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl text-white mb-6 leading-tight">One Sentence. <br /><span className="text-pink-400">Complete Campaign.</span></h2>
          <p className="text-white/70 text-lg mb-8 leading-relaxed">
            Replace 3 hours of manual setup with 3 seconds of AI magic. Just tell us what you're selling, and we'll handle the rest.
          </p>
          <ul className="space-y-4 mb-10">
            {['Targeting parameters', 'Ad copy variants', 'Landing page copy', 'Budget allocation'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-white/90">
                <CheckCircle2 className="text-pink-400 w-5 h-5" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="mb-6">
            <label className="block text-white/60 text-sm font-bold mb-2 uppercase tracking-wider">Describe Your Goal</label>
            <textarea 
              className="w-full bg-white/10 border border-white/20 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-pink-400 transition-all"
              rows={3}
              placeholder="Fill 40 JEE coaching seats in Kota for the upcoming batch..."
            ></textarea>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block text-white/60 text-sm font-bold mb-2 uppercase tracking-wider">Budget</label>
              <select className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white focus:outline-none">
                <option className="bg-dark-bg">₹50,000 - ₹1L</option>
                <option className="bg-dark-bg">₹1L - ₹5L</option>
              </select>
            </div>
            <div>
              <label className="block text-white/60 text-sm font-bold mb-2 uppercase tracking-wider">Duration</label>
              <select className="w-full bg-white/10 border border-white/20 rounded-xl p-3 text-white focus:outline-none">
                <option className="bg-dark-bg">30 Days</option>
                <option className="bg-dark-bg">60 Days</option>
              </select>
            </div>
          </div>

          <button className="w-full btn-gradient py-4 text-lg mb-8">Generate Campaign</button>

          <div className="pt-6 border-t border-white/10">
            <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">AI Recommendations</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-primary-purple/30 text-primary-purple text-xs font-bold rounded-lg border border-primary-purple/30">Target: Parents 35-50 yrs</span>
              <span className="px-3 py-1.5 bg-pink-400/20 text-pink-400 text-xs font-bold rounded-lg border border-pink-400/30">Best Channel: Meta Ads</span>
              <span className="px-3 py-1.5 bg-blue-400/20 text-blue-400 text-xs font-bold rounded-lg border border-blue-400/30">Copy: 3 variants ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: "Meta & Google Ads Automation", desc: "Automated bidding, creative rotation, and audience scaling across the world's biggest ad networks.", icon: <TrendingUp />, color: "bg-purple-600" },
    { title: "WhatsApp Campaign Automation", desc: "Broadcast campaigns, automated replies, and lead qualification bots that work while you sleep.", icon: <MessageSquare />, color: "bg-pink-600" },
    { title: "AI Content & Copy Writing", desc: "Generate thousands of ad variants, landing page copies, and social posts that actually convert.", icon: <PenTool />, color: "bg-violet-600" },
    { title: "Performance Analytics & Reporting", desc: "Beautiful, automated reports that show you exactly where your money is going and what it's bringing back.", icon: <BarChart3 />, color: "bg-orange-600" },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">What We <span className="gradient-text">Automate For You</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">End-to-end marketing automation tailored for the Indian market.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <div key={i} className={`${s.color} p-10 rounded-[2rem] text-white relative overflow-hidden group cursor-pointer`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/20 transition-all"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                  {React.cloneElement(s.icon as React.ReactElement, { className: "w-8 h-8" })}
                </div>
                <h3 className="text-3xl font-display font-extrabold mb-4 leading-tight">{s.title}</h3>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">{s.desc}</p>
                <div className="flex items-center gap-2 font-bold group-hover:gap-4 transition-all">
                  Get Started <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Rahul Sharma", role: "Founder, Kota Coaching Inst.", city: "Kota", text: "AdmAI helped us fill our batches in record time. The AI targeting for parents was spot on. Our cost per lead dropped by 40%." },
    { name: "Priya Patel", role: "Owner, Spice Garden Restaurant", city: "Ahmedabad", text: "Automating our WhatsApp bookings and Meta ads through AdmAI was the best decision. We now have a consistent flow of weekend customers." },
    { name: "Ankit Gupta", role: "CEO, Urban Threads Clothing", city: "Mumbai", text: "The AI content generation is magic. We used to spend days on ad copy, now it's done in seconds. Our ROAS has never been higher." },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Businesses That <span className="gradient-text">Trust AdmAI</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Join 1,000+ Indian businesses scaling with AI.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="p-8 rounded-3xl bg-card-bg border border-gray-100 card-shadow flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-gray-700 text-lg italic mb-8 leading-relaxed">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-purple to-pink-accent rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-dark-bg">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}, {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    { name: "Starter", price: "999", features: ["1 Active Campaign", "AI Copywriting", "Meta Ads Automation", "Basic Analytics"], popular: false },
    { name: "Growth", price: "2,499", features: ["5 Active Campaigns", "Advanced AI Targeting", "WhatsApp Automation", "Smart Budget Optimizer", "Priority Support"], popular: true },
    { name: "Pro", price: "5,999", features: ["Unlimited Campaigns", "Custom AI Models", "Full API Access", "Dedicated Account Manager", "White-label Reports"], popular: false },
  ];

  return (
    <section id="pricing" className="section-padding bg-[#F8F7FF]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Simple Pricing for <span className="gradient-text">Indian Businesses</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Choose the plan that fits your growth stage.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div key={i} className={`p-10 rounded-3xl bg-white border-2 transition-all duration-300 ${p.popular ? 'border-primary-purple shadow-2xl scale-105 z-10' : 'border-transparent shadow-lg'}`}>
              {p.popular && <div className="bg-primary-purple text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full w-fit mb-6 mx-auto">Most Popular</div>}
              <h3 className="text-2xl font-bold text-dark-bg mb-2 text-center">{p.name}</h3>
              <div className="flex items-baseline justify-center gap-1 mb-8">
                <span className="text-2xl font-bold text-dark-bg">₹</span>
                <span className="text-5xl font-display font-extrabold text-dark-bg">{p.price}</span>
                <span className="text-gray-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-10">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-600">
                    <CheckCircle2 className="text-emerald-500 w-5 h-5 flex-shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${p.popular ? 'btn-gradient' : 'bg-gray-100 text-dark-bg hover:bg-gray-200'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTABanner = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-purple to-pink-accent relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-white rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl text-white mb-6">Ready to 10x Your <br />Marketing ROI?</h2>
        <p className="text-white/80 text-xl mb-10">Start your 14-day free trial today. No credit card required.</p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="bg-white text-primary-purple font-bold py-4 px-10 rounded-full text-lg shadow-xl hover:scale-105 transition-all">
            Start Free Trial
          </button>
          <button className="bg-emerald-500 text-white font-bold py-4 px-10 rounded-full text-lg shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2">
            <MessageSquare className="w-5 h-5 fill-current" /> Talk to Us on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-dark-bg pt-20 pb-10 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-purple to-pink-accent rounded-lg flex items-center justify-center">
                <Zap className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-extrabold tracking-tighter">AdmAI</span>
            </div>
            <p className="text-white/60 text-lg max-w-xs mb-8">
              The AI-first marketing platform built for the next generation of Indian entrepreneurs.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all">
                  <Icon className="w-5 h-5 text-white/80" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Product</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-white transition-all">AI Targeting</a></li>
              <li><a href="#" className="hover:text-white transition-all">Auto Copy</a></li>
              <li><a href="#" className="hover:text-white transition-all">WhatsApp Bot</a></li>
              <li><a href="#" className="hover:text-white transition-all">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Company</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-white transition-all">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-all">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-all">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-all">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Resources</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-white transition-all">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-all">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-all">Community</a></li>
              <li><a href="#" className="hover:text-white transition-all">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© 2026 AdmAI Technologies Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-all">Terms</a>
            <a href="#" className="hover:text-white transition-all">Privacy</a>
            <a href="#" className="hover:text-white transition-all">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary-purple/30 selection:text-primary-purple">
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <HowItWorks />
      <DemoSection />
      <Services />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </div>
  );
}
