import React from 'react';
import { motion } from 'framer-motion';
import { Compass, HeartHandshake, Sparkles, Target } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

export const About: React.FC = () => {
  const { about } = portfolioData;

  return (
    <SectionWrapper
      id="about"
      eyebrow="About Me"
      title="A little bit about who I am"
      subtitle="Blending curiosity, structured thinking, and continuous growth."
      className="bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F6FC] border border-[#EFEAF8]">
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="w-5 h-5 text-[#6D28D9]" />
              <h3 className="text-lg font-semibold text-[#0F172A]">
                Professional Introduction
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed">{about.introduction}</p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <Compass className="w-5 h-5 text-[#6D28D9]" />
              <h3 className="text-lg font-semibold text-[#0F172A]">
                Interests & Career Goals
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              {about.interestsAndGoals}
            </p>
          </div>
        </motion.div>

        {/* Right: Strengths & Growth Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-5 h-5 text-[#6D28D9]" />
              <h3 className="text-lg font-semibold text-[#0F172A]">
                Professional Strengths
              </h3>
            </div>
            <ul className="space-y-3">
              {about.strengths.map((strength, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#7C3AED] shrink-0" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-navy-gradient text-white shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <HeartHandshake className="w-5 h-5 text-[#C4B5FD]" />
              <h3 className="text-lg font-semibold">
                Passion & Continuous Learning
              </h3>
            </div>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {about.growthStatement}
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
