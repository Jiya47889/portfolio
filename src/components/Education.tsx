import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

export const Education: React.FC = () => {
  return (
    <SectionWrapper
      id="education"
      eyebrow="Education"
      title="Academic Background"
      subtitle="Qualifications, specializations, and relevant coursework."
      className="bg-[#F8F6FC]/70"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.education.map((edu, idx) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#C4B5FD] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFEAF8] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-[#6D28D9]" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0F172A] text-white">
                  {edu.graduationYear}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-[#0F172A]">
                {edu.degree}
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#6D28D9] mt-1">
                {edu.institution}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  {edu.yearOfStudy}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EFEAF8]/70 text-[#5B21B6] font-medium">
                  <Award className="w-3.5 h-3.5" />
                  {edu.grade}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Relevant Coursework & Specialization
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((course, cIdx) => (
                  <span
                    key={cIdx}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-50 border border-slate-200 text-slate-700"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
