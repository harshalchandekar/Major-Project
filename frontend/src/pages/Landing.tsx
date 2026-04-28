import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Stethoscope, History, Upload, Brain, ClipboardList } from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function Landing() {
  return (
    <div className="min-h-screen" style={{ background: '#0d0d0d' }}>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)' }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            AI-Powered Plant Disease Detection
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-text-primary mb-6 leading-none"
          >
            Detect Plant Disease{' '}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)' }}
            >
              Instantly
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed px-2"
          >
            Upload a leaf photo and get AI-powered diagnosis with cure recommendations in seconds.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center"
          >
            <Link to="/analyze" id="cta-analyze-btn" className="btn-primary text-base px-8 py-3.5 w-full sm:w-auto justify-center">
              Analyze a Leaf
              <ArrowRight size={18} />
            </Link>
            <Link to="/history" className="btn-secondary text-base px-8 py-3.5 w-full sm:w-auto justify-center">
              View History
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">
              Everything you need
            </h2>
            <p className="text-text-muted text-lg">Built for farmers, gardeners, and plant enthusiasts</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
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
                className="glass-card-hover p-8"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{card.title}</h3>
                <p className="text-text-muted leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">How it works</h2>
            <p className="text-text-muted text-lg">Three simple steps to diagnose your plant</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { num: '01', icon: <Upload size={22} className="text-accent" />, title: 'Upload Leaf Photo', desc: 'Drag & drop or browse to upload a clear photo of the affected leaf.' },
              { num: '02', icon: <Brain size={22} className="text-accent" />, title: 'AI Analyzes Image', desc: 'Our deep learning model processes the image in real time to identify diseases.' },
              { num: '03', icon: <ClipboardList size={22} className="text-accent" />, title: 'Get Diagnosis & Cure', desc: 'Receive a full report with disease name, confidence, treatment and prevention steps.' },
            ].map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                {/* Step number — stacked above icon, no absolute positioning */}
                <div className="text-accent/20 text-7xl font-black leading-none select-none mb-2 tracking-tighter">
                  {step.num}
                </div>
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 mb-5">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{step.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/analyze" className="btn-primary px-10 py-4 text-base">
              Start Analyzing <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
