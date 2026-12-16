import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import { SectionWrapper } from './SectionWrapper';

export const Contact: React.FC = () => {
  const { personal } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <SectionWrapper
      id="contact"
      eyebrow="Contact"
      title="Get in Touch"
      subtitle="Have an opportunity or project in mind? Let's connect!"
      className="bg-[#F8F6FC]/70"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-4"
        >
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#C4B5FD] hover:shadow-sm transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-[#EFEAF8] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#6D28D9]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email
              </p>
              <p className="text-sm font-medium text-[#0F172A] truncate">
                {personal.email}
              </p>
            </div>
          </a>

          <a
            href={`tel:${personal.phone}`}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#C4B5FD] hover:shadow-sm transition-all"
          >
            <div className="w-11 h-11 rounded-xl bg-[#EFEAF8] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-[#6D28D9]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Phone
              </p>
              <p className="text-sm font-medium text-[#0F172A]">
                {personal.phone}
              </p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-200/80">
            <div className="w-11 h-11 rounded-xl bg-[#EFEAF8] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#6D28D9]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Location
              </p>
              <p className="text-sm font-medium text-[#0F172A]">
                {personal.location}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white border border-slate-200/80 text-sm font-medium text-[#0F172A] hover:border-[#7C3AED] hover:bg-[#EFEAF8]/50 transition-all"
            >
              <LinkedInIcon className="w-4 h-4 text-[#6D28D9]" />
              LinkedIn
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-white border border-slate-200/80 text-sm font-medium text-[#0F172A] hover:border-[#7C3AED] hover:bg-[#EFEAF8]/50 transition-all"
            >
              <GitHubIcon className="w-4 h-4 text-[#6D28D9]" />
              GitHub
            </a>
          </div>
        </motion.div>

        {/* Interactive Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-xs"
        >
          {submitted ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#6D28D9] mx-auto mb-3" />
              <h3 className="text-xl font-semibold text-[#0F172A]">
                Thank you for reaching out!
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                Your message has been recorded. Connect this form to Formspree,
                EmailJS, or your backend to receive live emails.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 px-5 py-2.5 rounded-xl bg-[#EFEAF8] text-[#5B21B6] text-sm font-semibold hover:bg-[#DFD5F3] transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Opportunity, collaboration, or question"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0F172A] text-white font-semibold text-sm hover:bg-[#1E293B] transition-all shadow-md hover:shadow-lg"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
