import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MousePointer2, Cloud, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import local images
import heroImg from '../WhatsApp Image 2026-02-28 at 12.17.27 PM.jpeg';
import galleryImg1 from '../WhatsApp Image 2026-02-28 at 12.28.35 PM.jpeg';
import galleryImg2 from '../WhatsApp Image 2026-02-28 at 12.28.54 PM.jpeg';
import galleryImg3 from '../WhatsApp Image 2026-02-28 at 12.29.01 PM.jpeg';
import galleryImg4 from '../WhatsApp Image 2026-02-28 at 12.29.08 PM.jpeg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 px-6">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-google-blue/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-google-red/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-google-yellow/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-google-green animate-pulse" />
            <span className="text-sm font-medium text-zinc-300">Global AI Yola x GDG Yola</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue via-google-red to-google-yellow">Vibe Coding</span> Experience
          </h1>
          
          <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed max-w-2xl">
            Empowering our ecosystem to transition from AI Users to AI Builders. Watch our community build full-stack web apps in minutes using natural language and Google AI Studio.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors">
              Join the Community
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link to="/gallery" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10">
              View Gallery
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-google-blue/20 to-google-green/20 rounded-2xl blur-2xl -z-10" />
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-bg-card shadow-2xl glow-blue">
            <img 
              src={heroImg} 
              alt="Diverse group of enthusiastic tech community members collaborating at a workshop" 
              className="w-full h-auto object-cover aspect-[4/3] opacity-90 hover:opacity-100 transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-google-yellow" />,
      title: "Prompt to App",
      description: "Using Gemini's advanced reasoning to turn natural English prompts into functional web apps instantly.",
      glowClass: "group-hover:glow-yellow",
      borderColor: "group-hover:border-google-yellow/50"
    },
    {
      icon: <MousePointer2 className="w-8 h-8 text-google-blue" />,
      title: "Annotate & Refine",
      description: "Iterating on the fly using AI Studio's visual annotation mode to perfect the UI and user experience.",
      glowClass: "group-hover:glow-blue",
      borderColor: "group-hover:border-google-blue/50"
    },
    {
      icon: <Cloud className="w-8 h-8 text-google-green" />,
      title: "One-Click Deploy",
      description: "Taking our ideas from local prototypes to live production URLs using Google Cloud Run.",
      glowClass: "group-hover:glow-green",
      borderColor: "group-hover:border-google-green/50"
    }
  ];

  return (
    <section className="py-24 px-6 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Vibe Coding</h2>
          <p className="text-zinc-400 text-lg">
            Discover the core concepts taught at our event that are revolutionizing how we build software.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative p-8 rounded-2xl bg-bg-card border border-white/5 transition-all duration-300 ${feature.borderColor}`}
            >
              <div className={`absolute inset-0 rounded-2xl transition-all duration-300 opacity-0 group-hover:opacity-100 ${feature.glowClass} -z-10`} />
              <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
};

export default Home;
