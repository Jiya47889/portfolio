import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

export const Projects: React.FC = () => {
  return (
    <SectionWrapper
      id="projects"
      eyebrow="Projects"
      title="Selected Work & Projects"
      subtitle="A curated gallery of projects, case studies, and technical explorations."
      className="bg-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {portfolioData.projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-[#C4B5FD] transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Project Preview / Image Placeholder */}
            <div className="relative h-48 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#4C1D95] overflow-hidden flex items-center justify-center">
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="text-center p-4">
                  <FolderGit2 className="w-10 h-10 text-[#C4B5FD] mx-auto mb-2 opacity-90 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">
                    Project Preview Placeholder
                  </span>
                </div>
              )}
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 text-[#0F172A] backdrop-blur-xs">
                {project.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] group-hover:text-[#6D28D9] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-[#F8F6FC] text-[#5B21B6] border border-[#EFEAF8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-[#0F172A] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  Code
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] hover:text-[#5B21B6] transition-colors"
                >
                  Live Demo
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
};
