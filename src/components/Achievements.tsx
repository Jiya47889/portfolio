import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookMarked,
  Flame,
  Medal,
  Trophy,
} from 'lucide-react';
import { type AchievementItem, portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

const categoryIcon: Record<AchievementItem['category'], React.ReactNode> = {
  Academic: <BookMarked className="w-5 h-5 text-[#6D28D9]" />,
  Award: <Trophy className="w-5 h-5 text-[#6D28D9]" />,
  Certification: <BadgeCheck className="w-5 h-5 text-[#6D28D9]" />,
  Workshop: <Flame className="w-5 h-5 text-[#6D28D9]" />,
  Competition: <Medal className="w-5 h-5 text-[#6D28D9]" />,
  Extracurricular: <Award className="w-5 h-5 text-[#6D28D9]" />,
};

export const Achievements: React.FC = () => {
  return (
    <SectionWrapper
      id="achievements"
      eyebrow="Achievements & Certifications"
      title="Milestones & Recognitions"
      subtitle="Academic honors, certifications, workshops, competitions, and extracurricular highlights."
      className="bg-[#F8F6FC]/70"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioData.achievements.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#C4B5FD] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#EFEAF8] flex items-center justify-center shrink-0">
                  {categoryIcon[item.category]}
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F8F6FC] text-[#5B21B6] border border-[#DFD5F3]">
                  {item.category}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[#0F172A] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm font-medium text-[#6D28D9] mt-1">
                {item.issuer}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 text-xs font-medium text-slate-400">
              {item.date}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
