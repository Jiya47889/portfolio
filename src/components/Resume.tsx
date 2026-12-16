import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

export const Resume: React.FC = () => {
  const { personal, resume } = portfolioData;

  return (
    <SectionWrapper
      id="resume"
      eyebrow="Resume"
      title="Curriculum Vitae"
      subtitle="Download a copy or view my resume online."
      className="bg-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-navy-gradient text-white p-8 sm:p-12 shadow-xl relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#7C3AED]/25 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DDD6FE] text-xs font-semibold uppercase tracking-wider mb-4">
              <FileText className="w-3.5 h-3.5" />
              Professional Summary
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold">
              {personal.name} — Resume
            </h3>
            <p className="mt-3 text-slate-300 leading-relaxed max-w-2xl">
              {resume.summary}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5">
            <a
              href={personal.resumeUrl}
              download="Jiya_James_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0F172A] font-semibold text-sm hover:bg-[#EFEAF8] transition-colors shadow-md"
            >
              <Download className="w-4 h-4 text-[#6D28D9]" />
              Download Resume
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white border border-white/20 font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              <Eye className="w-4 h-4" />
              View Resume
            </a>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
};
