import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, User } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { personal } = portfolioData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-lavender-gradient overflow-hidden"
    >
      {/* Subtle animated background orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.5, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#DFD5F3] blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#E9E4F5] blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#DFD5F3] text-xs font-semibold uppercase tracking-[0.18em] text-[#5B21B6] shadow-xs mb-6">
            Welcome to my portfolio
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] tracking-tight leading-[1.12]">
            {personal.name}
          </h1>

          <p className="mt-4 text-lg sm:text-xl font-medium text-[#475569]">
            {personal.headline}
          </p>

          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {personal.shortIntro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F172A] text-white font-medium text-sm hover:bg-[#1E293B] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Explore My Portfolio
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={personal.resumeUrl}
              download="Jiya_James_Resume.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0F172A] border border-slate-300 font-medium text-sm hover:border-[#7C3AED] hover:bg-[#F8F6FC] transition-all shadow-xs hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-[#6D28D9]" />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center justify-center lg:justify-start gap-4">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0F172A] hover:border-[#7C3AED] hover:bg-[#EFEAF8]/60 transition-all shadow-xs"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0F172A] hover:border-[#7C3AED] hover:bg-[#EFEAF8]/60 transition-all shadow-xs"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send Email"
              className="p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-[#0F172A] hover:border-[#7C3AED] hover:bg-[#EFEAF8]/60 transition-all shadow-xs"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Profile Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#0F172A] via-[#4C1D95] to-[#C4B5FD] rotate-3 opacity-20" />
            <div className="relative w-full h-full rounded-3xl bg-white border border-[#DFD5F3] shadow-xl overflow-hidden flex flex-col items-center justify-center p-6 text-center">
              {personal.profileImageUrl ? (
                <img
                  src={personal.profileImageUrl}
                  alt={personal.name}
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                <>
                  <div className="w-24 h-24 rounded-full bg-[#EFEAF8] flex items-center justify-center mb-4 border border-[#DFD5F3]">
                    <User className="w-10 h-10 text-[#6D28D9]" />
                  </div>
                  <p className="font-display text-xl font-semibold text-[#0F172A]">
                    {personal.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-1.5 max-w-[200px]">
                    Profile Image Placeholder — Add your photo in{' '}
                    <code className="text-[#6D28D9]">portfolioData.ts</code>
                  </p>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
