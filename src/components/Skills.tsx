import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Crown,
  Lightbulb,
  MessageSquare,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

const iconMap: Record<SkillCategory['iconName'], React.ReactNode> = {
  Cpu: <Cpu className="w-5 h-5 text-[#6D28D9]" />,
  Code2: <Code2 className="w-5 h-5 text-[#6D28D9]" />,
  Wrench: <Wrench className="w-5 h-5 text-[#6D28D9]" />,
  MessageSquare: <MessageSquare className="w-5 h-5 text-[#6D28D9]" />,
  Crown: <Crown className="w-5 h-5 text-[#6D28D9]" />,
  Lightbulb: <Lightbulb className="w-5 h-5 text-[#6D28D9]" />,
  Users: <Users className="w-5 h-5 text-[#6D28D9]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#6D28D9]" />,
};

export const Skills: React.FC = () => {
  return (
    <SectionWrapper
      id="skills"
      eyebrow="Skills & Capabilities"
      title="Core Competencies"
      subtitle="A balanced blend of technical capabilities and interpersonal strengths. All entries are editable placeholders."
      className="bg-[#F8F6FC]/70"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioData.skills.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-[#C4B5FD] transition-all duration-300 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#EFEAF8] flex items-center justify-center shrink-0">
                {iconMap[category.iconName]}
              </div>
              <h3 className="font-semibold text-[#0F172A] text-base leading-snug">
                {category.title}
              </h3>
            </div>

            <div className="space-y-4 flex-1">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-slate-700 font-medium truncate pr-2">
                      {skill.name}
                    </span>
                    {typeof skill.level === 'number' && (
                      <span className="text-xs text-slate-400 font-medium">
                        {skill.level}%
                      </span>
                    )}
                  </div>
                  {typeof skill.level === 'number' && (
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0F172A] to-[#7C3AED]"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
