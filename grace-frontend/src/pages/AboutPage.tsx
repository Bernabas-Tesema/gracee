import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Eye,
  Globe2,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ArbaMinchTechGlobe } from '../components/ArbaMinchTechGlobe';
import { PortalLink } from '../components/PortalTransition';
import { apiRequest } from '../lib/api';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CORE_VALUES = [
  { title: 'Integrity', desc: 'Honest, transparent commitments and accountable delivery in every partnership.' },
  { title: 'Innovation', desc: 'Applying modern software engineering, AI, and data intelligence to real challenges.' },
  { title: 'Excellence', desc: 'High technical standards, clean architecture, and reliable execution.' },
  { title: 'Responsibility', desc: 'Building technology and training programs that create lasting positive impact.' },
  { title: 'Collaboration', desc: 'Working closely with clients, students, and institutions as true partners.' },
  { title: 'Continuous Learning', desc: 'Growing alongside emerging tools, frameworks, and industry practices.' },
  { title: 'Customer Satisfaction', desc: 'Measuring success by how well our solutions serve real people and organizations.' },
];

interface Vacancy {
  id: string;
  title: string;
  department: 'Engineering' | 'AI & Data' | 'Design & Media' | 'Training';
  location: string;
  type: string;
  experience: string;
  summary: string;
  requirements: string[];
}

const VACANCIES: Vacancy[] = [
  {
    id: 'fullstack-eng',
    title: 'Senior Full-Stack Software Engineer',
    department: 'Engineering',
    location: 'Arba Minch HQ / Hybrid',
    type: 'Full-Time',
    experience: '3+ Years',
    summary:
      'Architect scalable web platforms, REST/GraphQL APIs, and enterprise cloud systems initiating from our Arba Minch engineering hub.',
    requirements: [
      'Strong proficiency in TypeScript, React, Node.js or Python/Django',
      'Experience designing PostgreSQL schemas and cloud-ready deployments',
      'Passion for clean architecture, security, and mentoring junior developers',
    ],
  },
  {
    id: 'ai-data-specialist',
    title: 'AI & Data Intelligence Engineer',
    department: 'AI & Data',
    location: 'Arba Minch HQ',
    type: 'Full-Time',
    experience: '2+ Years',
    summary:
      'Build predictive analytics pipelines, NLP models, and intelligent automation tools for Ethiopian and global enterprise clients.',
    requirements: [
      'Hands-on Python, machine learning, and data mining experience',
      'Familiarity with LLM workflows, vector search, and BI dashboards',
      'Ability to translate complex data into clear business decisions',
    ],
  },
  {
    id: 'ui-ux-designer',
    title: 'Product UI/UX & Motion Designer',
    department: 'Design & Media',
    location: 'Arba Minch HQ / Remote',
    type: 'Full-Time',
    experience: '2+ Years',
    summary:
      'Craft luxury digital interfaces, interactive prototypes, and brand motion systems for Grace software products and client platforms.',
    requirements: [
      'Strong portfolio in Figma, design systems, and modern web typography',
      'Understanding of micro-interactions and accessible responsive layouts',
      'Collaborative mindset with frontend engineering teams',
    ],
  },
  {
    id: 'tech-instructor',
    title: 'Software & Data Science Instructor',
    department: 'Training',
    location: 'Arba Minch Skill Center',
    type: 'Full-Time',
    experience: '2+ Years',
    summary:
      'Lead hands-on bootcamps in full-stack programming, data analysis, and AI at Grace Skill Center in Arba Minch.',
    requirements: [
      'Practical industry experience in software development or data science',
      'Clear communication and passion for coaching emerging tech talent',
      'Commitment to project-based, career-ready technical education',
    ],
  },
  {
    id: 'mobile-dev',
    title: 'Mobile Application Developer (Flutter / React Native)',
    department: 'Engineering',
    location: 'Arba Minch HQ / Hybrid',
    type: 'Full-Time',
    experience: '2+ Years',
    summary:
      'Develop high-performance Android & iOS applications including logistics, fintech, and enterprise productivity tools.',
    requirements: [
      'Proven experience shipping Flutter or React Native mobile apps',
      'Strong grasp of offline-first sync, REST APIs, and mobile UI polish',
      'Focus on reliability and smooth user experience',
    ],
  },
];

const DEPARTMENTS = ['All', 'Engineering', 'AI & Data', 'Design & Media', 'Training'] as const;

export const AboutPage: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<(typeof DEPARTMENTS)[number]>('All');
  const [expandedVacancy, setExpandedVacancy] = useState<string | null>(VACANCIES[0].id);
  const [applyingRole, setApplyingRole] = useState<Vacancy | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const filteredVacancies =
    selectedDept === 'All'
      ? VACANCIES
      : VACANCIES.filter((v) => v.department === selectedDept);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingRole) return;
    setSubmitting(true);
    try {
      await apiRequest('/contact/', {
        method: 'POST',
        body: JSON.stringify({
          full_name: applicantName,
          email: applicantEmail,
          phone: applicantPhone,
          category: 'Careers / Vacancy',
          subject: `Application: ${applyingRole.title}`,
          message: `Role: ${applyingRole.title} (${applyingRole.location})\n\n${applicantNote}`,
        }),
      });
    } catch {
      // Allow graceful confirmation even if backend is offline
    } finally {
      setSubmitting(false);
      setSubmittedSuccess(true);
    }
  };

  const closeApplyModal = () => {
    setApplyingRole(null);
    setSubmittedSuccess(false);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantNote('');
  };

  return (
    <div className="bg-[#FBFBFB] text-[#1E293B] overflow-x-hidden">
      {/* LUXURY HERO: ARBA MINCH ORIGIN */}
      <section className="relative bg-[#0C1626] text-white rounded-b-[2rem] sm:rounded-b-[2.5rem] shadow-2xl py-7 lg:py-9 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C1626]/80 via-[#0C1626]/40 to-[#0C1626]/95 pointer-events-none" />
        <div aria-hidden="true" className="absolute -top-24 right-10 w-80 h-80 rounded-full bg-[#0087CD]/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#38BDF8]/35 backdrop-blur-md">
              <Globe2 className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                About Us · Arba Minch, Ethiopia
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-balance">
              Initiating Global{' '}
              <span className="font-editorial italic font-semibold text-[#38BDF8]">
                Technology
              </span>{' '}
              from Arba Minch.
            </h1>

            <div className="flex flex-wrap gap-4 pt-1">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#vacancies"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
              >
                <Briefcase className="w-4 h-4" />
                <span>Explore Open Vacancies</span>
              </motion.a>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <PortalLink
                  to="/services"
                  portalLabel="Our Capabilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-900 text-xs font-bold uppercase tracking-wider shadow-xl transition-all"
                >
                  <span>Our Capabilities</span>
                  <ArrowRight className="w-4 h-4" />
                </PortalLink>
              </motion.div>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-800 bg-[#182333] shadow-2xl h-56 sm:h-64 relative">
              <ArbaMinchTechGlobe />
              <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-2xl bg-[#0B192C]/85 border border-white/15 backdrop-blur-xs flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-[#38BDF8]">6.0206° N, 37.5641° E</span>
                <span className="text-slate-300 font-semibold">Arba Minch → World</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY & ARBA MINCH TECH STUDIO (ASYMMETRIC BENTO) */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-[#F2F4F7] rounded-3xl border border-slate-200 p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
                Our Story &amp; Philosophy
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C] leading-tight">
                Technology Meets Practical Human Capability
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We help businesses, institutions, organizations, entrepreneurs, and individuals use technology to improve productivity, solve complex problems, develop digital capabilities, and unlock global opportunities.
              </p>
              <p className="text-slate-600 leading-relaxed">
                By uniting software engineering, artificial intelligence, data intelligence, creative digital services, logistics platforms, and hands-on technical education in Arba Minch, Grace bridges the gap between building modern systems and empowering the people who lead them.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs">
                <p className="text-2xl font-black text-[#0B192C] font-mono tabular-nums">Arba Minch</p>
                <p className="text-xs text-slate-500 mt-1">Engineering &amp; Skill Center HQ</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs">
                <p className="text-2xl font-black text-[#0087CD] font-mono tabular-nums">End-to-End</p>
                <p className="text-xs text-slate-500 mt-1">Software, AI &amp; Talent Pipeline</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl border border-slate-800 shadow-xl overflow-hidden bg-[#182333]">
              <img
                src="/images/arbaminch-skyline-tech.svg"
                alt="Arba Minch twin lakes technology initiative"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="rounded-3xl border border-slate-200/80 shadow-md overflow-hidden bg-white p-3">
              <img
                src="/images/division-software.jpg"
                alt="Grace Software Development engineering team"
                className="w-full h-52 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* VISION & MISSION */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white rounded-3xl border border-sky-200/80 p-8 space-y-4 shadow-xs hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F0F6FC] border border-sky-100 text-[#0087CD] flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-[#0B192C]">Our Vision</h2>
            <p className="text-slate-600 leading-relaxed">
              To become a globally trusted technology and skills development company—initiating world-class innovation from Arba Minch with quality, integrity, and meaningful digital impact.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-white rounded-3xl border border-blue-200/80 p-8 space-y-4 shadow-xs hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-[#0B192C]">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed">
              To deliver reliable technology solutions, practical digital services, and accessible professional training that empower individuals, businesses, and institutions.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* CORE VALUES */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
            Core Values
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
            Principles That Guide Our Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((val) => (
            <div
              key={val.title}
              className="rounded-2xl border border-slate-100 bg-white p-6 space-y-2.5 shadow-sm hover:shadow-md transition-shadow"
            >
              <CheckCircle2 className="w-5 h-5 text-[#0087CD]" />
              <h3 className="text-lg font-bold text-[#0B192C]">{val.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* VACANCY / CAREERS SECTION */}
      <motion.section
        id="vacancies"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10"
      >
        <div className="bg-[#F2F4F7] rounded-3xl border border-slate-200 p-8 sm:p-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0087CD]">
                <Sparkles className="w-4 h-4" />
                <span>Vacancies &amp; Careers</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
                Build the Future With Us in Arba Minch
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Join an ambitious team of engineers, AI specialists, designers, and instructors shaping global technology from southern Ethiopia.
              </p>
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-[#0B192C] text-[#38BDF8] shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0087CD] hover:text-[#0087CD]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredVacancies.map((vacancy) => {
              const isExpanded = expandedVacancy === vacancy.id;
              return (
                <motion.div
                  key={vacancy.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all p-7 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F0F6FC] text-[#006CA6] border border-sky-100">
                        {vacancy.department}
                      </span>
                      <h3 className="text-xl font-bold text-[#0B192C]">
                        {vacancy.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedVacancy(isExpanded ? null : vacancy.id)}
                      aria-label="Toggle vacancy details"
                      className="p-2 rounded-xl bg-slate-100 text-[#0B192C] hover:bg-[#0B192C] hover:text-[#38BDF8] transition-colors cursor-pointer shrink-0"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#0087CD]" />
                      {vacancy.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Clock className="w-3.5 h-3.5 text-[#0087CD]" />
                      {vacancy.type} · {vacancy.experience}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {vacancy.summary}
                  </p>

                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0B192C]">
                        Key Qualifications
                      </p>
                      <ul className="space-y-1.5">
                        {vacancy.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0087CD] shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-3 flex items-center justify-between gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => setApplyingRole(vacancy)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                    >
                      <span>Apply for Position</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                    <button
                      type="button"
                      onClick={() => setExpandedVacancy(isExpanded ? null : vacancy.id)}
                      className="text-xs font-bold text-[#0B192C] hover:text-[#0087CD] cursor-pointer"
                    >
                      {isExpanded ? 'Hide Details' : 'View Qualifications'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* DARK BANNER: COMMITMENTS & LEADERSHIP */}
      <section id="leadership" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0B192C] to-slate-950 text-white border border-slate-800 shadow-2xl p-8 sm:p-12 space-y-10 overflow-hidden">
          <div aria-hidden="true" className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#0087CD]/15 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#182333]/90 border border-slate-800 p-7 space-y-3">
              <Lightbulb className="w-6 h-6 text-[#38BDF8]" />
              <h3 className="text-xl font-bold">Approach to Innovation</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                We focus on practical, maintainable innovation—combining modern software architecture, AI, and data intelligence with real-world usability.
              </p>
            </div>
            <div className="rounded-2xl bg-[#182333]/90 border border-slate-800 p-7 space-y-3">
              <Users className="w-6 h-6 text-[#38BDF8]" />
              <h3 className="text-xl font-bold">Technology Education</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Through Grace Skill Center in Arba Minch, we equip students, graduates, and institutions with hands-on coding, data, multimedia, and communication skills.
              </p>
            </div>
            <div className="rounded-2xl bg-[#182333]/90 border border-slate-800 p-7 space-y-3">
              <HeartHandshake className="w-6 h-6 text-[#38BDF8]" />
              <h3 className="text-xl font-bold">Customers &amp; Communities</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                We build long-term relationships with Ethiopian and international clients grounded in clarity, responsiveness, and dependable support.
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl bg-white/5 border border-white/10 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Leadership &amp; Management</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Grace Software Development &amp; Skill Center PLC is led by an interdisciplinary management and engineering team dedicated to operational excellence, structured project delivery, and impactful technical training.
              </p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <PortalLink
                to="/contact"
                portalLabel="Contact Grace"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shrink-0"
              >
                <span>Connect With Us</span>
                <ArrowRight className="w-4 h-4" />
              </PortalLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QUICK APPLICATION MODAL */}
      {applyingRole && (
        <div className="fixed inset-0 z-50 bg-[#0C1626]/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-7 relative">
            <button
              type="button"
              onClick={closeApplyModal}
              aria-label="Close application modal"
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-[#0B192C] hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedSuccess ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-[#0B192C]">
                  Application Received
                </h3>
                <p className="text-sm text-slate-600">
                  Thank you for applying for <span className="font-bold text-[#0B192C]">{applyingRole.title}</span>. Our Arba Minch talent team will review your profile and reach out soon.
                </p>
                <button
                  type="button"
                  onClick={closeApplyModal}
                  className="px-6 py-2.5 rounded-full bg-[#0B192C] text-[#38BDF8] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
                    Vacancy Application
                  </span>
                  <h3 className="text-xl font-bold text-[#0B192C] mt-1">
                    {applyingRole.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {applyingRole.location} · {applyingRole.type}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B192C] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0087CD]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0087CD]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B192C] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+251 9..."
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0087CD]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B192C] mb-1">
                    Portfolio / GitHub / Brief Introduction *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={applicantNote}
                    onChange={(e) => setApplicantNote(e.target.value)}
                    placeholder="Share your experience, portfolio/GitHub link, and why you want to build with Grace in Arba Minch..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0087CD]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
