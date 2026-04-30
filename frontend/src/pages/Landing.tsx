import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Stethoscope, History, Upload, Brain, ClipboardList, CheckCircle2, Star, ShieldCheck, Activity } from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Noise Texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 px-6">
        {/* Background glow */}
        <div
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <motion.div
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-sm font-medium mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                AI-Powered Disease Detection
              </motion.div>

              <motion.h1
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-text-primary mb-6 leading-[1.1]"
              >
                Diagnose plant diseases in{' '}
                <span
                  className="text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' }}
                >
                  seconds.
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
              >
                Upload a leaf photo and get an instant AI-powered diagnosis, complete with actionable treatment recommendations.
              </motion.p>

              <motion.div
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
              >
                <Link to="/analyze" id="cta-analyze-btn" className="btn-primary text-base px-8 py-4 w-full sm:w-auto justify-center rounded-xl shadow-[0_8px_30px_rgba(34,197,94,0.2)] hover:shadow-[0_8px_30px_rgba(34,197,94,0.4)]">
                  Try it Free
                  <ArrowRight size={18} />
                </Link>
                {/* <Link to="/analyze" className="btn-secondary text-base px-8 py-4 w-full sm:w-auto justify-center rounded-xl">
                  View Demo
                </Link> */}
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 flex items-center gap-6 justify-center lg:justify-start text-sm text-text-muted font-medium"
              >
                {/* <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> No credit card</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Instant results</div> */}
              </motion.div>
            </div>

            {/* Right Content (Glass Card Showcase) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/20 blur-[100px] rounded-full z-0" />

              <div className="glass-card relative z-10 p-4 rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=1000"
                    alt="Healthy Monstera Leaf"
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Floating Badges */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="absolute top-6 right-6 glass-card px-4 py-2 flex items-center gap-2 shadow-lg"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="font-semibold text-sm">98% Accuracy</span>
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-6 left-6 glass-card px-4 py-3 flex items-center gap-3 shadow-lg"
                  >
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <Activity size={18} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs text-text-muted">Analysis Time</div>
                      <div className="font-bold text-sm">&lt; 2s Response</div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">
              Everything you need
            </h2>
            <p className="text-text-muted text-lg">Built for farmers, gardeners, and plant enthusiasts</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap size={24} className="text-accent" />,
                title: 'Instant Analysis',
                desc: 'Results in under 2 seconds using our optimized deep learning model trained on thousands of plant images.',
              },
              {
                icon: <Stethoscope size={24} className="text-accent" />,
                title: 'Disease + Cure',
                desc: 'Get detailed diagnosis with symptoms, step-by-step treatment plans, and actionable prevention tips.',
              },
              {
                icon: <History size={24} className="text-accent" />,
                title: 'Scan History',
                desc: 'All your past scans are automatically saved. Track the health of your plants over time with ease.',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-hover p-8 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{card.title}</h3>
                <p className="text-text-muted leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works (Timeline) */}
      <section id="how-it-works" className="py-24 px-6 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">How it works</h2>
            <p className="text-text-muted text-lg">Three simple steps to healthier plants</p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative z-10">
              {[
                { num: '01', icon: <Upload size={24} className="text-accent" />, title: 'Upload Image', desc: 'Snap a photo or upload an image of the affected plant leaf.' },
                { num: '02', icon: <Brain size={24} className="text-accent" />, title: 'AI Analysis', desc: 'Our deep learning engine processes the image in real-time.' },
                { num: '03', icon: <ClipboardList size={24} className="text-accent" />, title: 'Get Results', desc: 'Receive instant diagnosis and actionable treatment steps.' },
              ].map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center relative"
                >
                  <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center mb-6 relative group shadow-lg">
                    {/* Glowing Node */}
                    <div className="absolute inset-0 rounded-full bg-accent/20 blur-md group-hover:bg-accent/40 transition-colors" />
                    <div className="relative z-10">{step.icon}</div>

                    {/* Step number badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-black font-bold flex items-center justify-center text-sm shadow-md">
                      {step.num}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-3">{step.title}</h3>
                  <p className="text-text-muted text-base leading-relaxed max-w-[250px]">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <Link to="/analyze" className="btn-primary px-10 py-4 text-lg rounded-xl shadow-[0_8px_30px_rgba(34,197,94,0.2)]">
              Start Analyzing <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="py-24 px-6 relative z-10 overflow-hidden bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-text-primary mb-4">Why Choose Us</h2>
            <p className="text-text-muted text-lg">The most reliable tool for your plant's health</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-8">
                {[
                  { title: "High Accuracy Models", desc: "Trained on millions of plant images to ensure we identify even the rarest diseases." },
                  { title: "Lightning Fast Analysis", desc: "Our edge-optimized AI delivers results before you can even blink." },
                  { title: "Actionable Treatments", desc: "We don't just tell you the problem; we provide a clear, step-by-step solution." },
                  { title: "Track Your Progress", desc: "Easily maintain a log of your scans to see how your plants recover over time." }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 size={16} className="text-accent" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-text-primary">{feature.title}</h4>
                      <p className="text-text-muted mt-1 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative hidden md:block h-[450px]"
            >
              <div className="absolute inset-0 bg-accent/10 blur-[80px] rounded-full" />
              <div className="glass-card w-full h-full p-8 relative z-10 flex flex-col justify-center items-center text-center">
                <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                  <ShieldCheck size={40} className="text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">Your Plant's Best Friend</h3>
                <p className="text-text-muted">Join thousands of happy gardeners today.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust / Social Proof */}
      <section id="testimonials" className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <ShieldCheck size={20} className="text-accent" />
              <span className="font-semibold text-accent">Trusted by Experts</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Used by 10,000+ growers worldwide
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Sarah Jenkins", role: "Botanist", quote: "The accuracy is remarkable. It identifies rare blights that even experienced agronomists miss." },
              { name: "David Chen", role: "Commercial Farmer", quote: "LeafScan has saved my tomato crops twice this season. The treatment recommendations are spot on." },
              { name: "Elena Rodriguez", role: "Urban Gardener", quote: "Finally an app that works instantly without annoying ads. The interface is beautiful and so easy to use." }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 flex flex-col h-full"
              >
                <div className="flex text-accent mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-text-primary text-lg mb-8 flex-grow">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent to-accent-dark flex items-center justify-center text-black font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-text-primary text-sm">{testimonial.name}</div>
                    <div className="text-xs text-text-muted">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
