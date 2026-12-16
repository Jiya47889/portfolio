import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

export const Experience: React.FC = () => {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="Experience"
      title="Work & Relevant Experience"
      subtitle="Showcasing internships, volunteering, freelance work, academic roles, and professional experience."
      className="bg-white"
    >
      <div className="relative pl-6 sm:pl-8 border-l-2 border-[#DFD5F3] space-y-10">
        {portfolioData.experience.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-[33px] sm:-left-[41px] top-1.5 w-4 h-4 rounded-full bg-[#7C3AED] ring-4 ring-[#EFEAF8]" />

            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-[#C4B5FD] transition-all">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#EFEAF8] text-[#5B21B6]">
                  <Briefcase className="w-3.5 h-3.5" />
                  {item.type}
                </span>
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {item.location}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-[#0F172A]">
                {item.jobTitle}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#6D28D9] mt-0.5">
                {item.company}
              </p>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    Contributions & Accomplishments
                  </h4>
                  <ul className="space-y-2">
                    {item.accomplishments.map((acc, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7C3AED] shrink-0" />
                        <span>{acc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
