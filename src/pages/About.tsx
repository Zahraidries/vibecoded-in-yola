import React from 'react';
import { motion } from 'motion/react';
import { Users, Code, Globe2 } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-google-green">Our Community</span>
          </h1>
          <p className="text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Global AI Yola and GDG Yola have partnered to bring the latest in artificial intelligence and web development to the Northern tech ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-2xl bg-bg-card border border-white/5 space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-google-blue/10 flex items-center justify-center text-google-blue">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold">Who We Are</h3>
            <p className="text-zinc-400 leading-relaxed">
              A vibrant community of developers, designers, and tech enthusiasts dedicated to learning and growing together in Yola.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-2xl bg-bg-card border border-white/5 space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-google-red/10 flex items-center justify-center text-google-red">
              <Code className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold">What We Do</h3>
            <p className="text-zinc-400 leading-relaxed">
              We host workshops, hackathons, and study jams to equip our members with practical, cutting-edge skills like Vibe Coding.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 rounded-2xl bg-bg-card border border-white/5 space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-google-yellow/10 flex items-center justify-center text-google-yellow">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold">Our Mission</h3>
            <p className="text-zinc-400 leading-relaxed">
              To bridge the global tech gap by empowering local talent to build world-class solutions using Google's AI tools.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-google-blue/10 to-google-green/10 border border-white/10 text-center space-y-6"
        >
          <h2 className="text-3xl font-bold">Join the Movement</h2>
          <p className="text-lg text-zinc-300 max-w-2xl mx-auto">
            Whether you are a seasoned developer or just starting out, there is a place for you in our community. Let's transition from being just AI users to becoming AI builders.
          </p>
          <button className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors mt-4">
            Become a Member
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
