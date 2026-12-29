import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useSite } from '../context/SiteContext';
import { apiRequest } from '../lib/api';
import type { Course, Project, Service } from '../types';
import { ServiceIcon } from '../components/ServiceIcon';
import { ContactFormBlock } from '../components/ContactFormBlock';
import { ArbaMinchTechGlobe } from '../components/ArbaMinchTechGlobe';
import { PortalLink } from '../components/PortalTransition';

const MARQUEE_ITEMS = [
  'Initiated in Arba Minch',
  'Software Development',
  'AI & Data Intelligence',
  'Web & Mobile Applications',
  'Data Mining & Analytics',
  'IT & Cloud Consulting',
  'UI/UX Product Design',
  'Automation & Integration',
  'KOKO Delivery & Logistics',
  'Grace Skill Center',
  'Digital Marketing & Media',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const BADGE_STYLES = [
  'bg-[#F0F6FC] text-[#0087CD] border border-sky-100',
  'bg-blue-50 text-blue-600 border border-blue-100',
  'bg-emerald-50 text-emerald-600 border border-emerald-100',
];

const CARD_ACCENT_BORDERS = [
  'border-sky-200/80',
  'border-blue-200/80',
  'border-emerald-200/80',
];

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const { companyInfo } = useSite();
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    apiRequest<Service[]>('/services/').then(setServices).catch(() => {});
    apiRequest<Project[]>('/projects/').then(setProjects).catch(() => {});
    apiRequest<Course[]>('/courses/').then(setCourses).catch(() => {});
  }, []);

  const divisionImages = [
    '/images/division-software.jpg',
    '/images/division-digital.jpg',
    '/images/hero-grace.jpg',
  ];

  return (
    <div className="bg-[#FBFBFB] text-[#1E293B] overflow-x-hidden">
      {/* SECTION 1: FULL-BLEED LUXURY HERO */}
      <section className="relative min-h-[38vh] sm:min-h-[42vh] bg-[#0C1626] rounded-b-[2rem] sm:rounded-b-[2.5rem] shadow-2xl overflow-hidden flex flex-col justify-between text-white">
        {/* Full-bleed background photography + scrim */}
        <img
          src="/images/hero-grace.jpg"
          alt="Grace Software Development and Skill Center workspace"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.72] contrast-105 opacity-45 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0C1626]/80 via-[#0C1626]/40 to-[#0C1626]/90 pointer-events-none" />

        {/* Subtle Interactive Arba Minch Globe Ambient Backdrop */}
        <div className="absolute inset-0 opacity-55 pointer-events-none">
          <ArbaMinchTechGlobe />
        </div>

        {/* Centered Top-to-Middle Stack */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-6 text-center space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-[#38BDF8]/35 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              {t.hero.locationTag}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-balance text-white"
          >
            Empowering Businesses Through{' '}
            <span className="font-editorial italic font-semibold text-[#38BDF8]">
              Technology
            </span>{' '}
            and Skills.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <PortalLink
                to="/services"
                portalLabel="Grace Services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-slate-900 font-bold text-sm shadow-xl transition-all"
              >
                <span>{t.hero.ctaServices}</span>
                <ArrowRight className="w-4 h-4" />
              </PortalLink>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <PortalLink
                to="/skill-center"
                portalLabel="Skill Center"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white font-bold text-sm shadow-lg transition-all"
              >
                <span>{t.hero.ctaTraining}</span>
              </PortalLink>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator + Marquee */}
        <div className="relative z-10 space-y-6">
          <div className="flex justify-center">
            <a
              href="#introduction"
              aria-label="Scroll to introduction"
              className="w-10 h-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-[#38BDF8] animate-bounce"
            >
              <ChevronDown className="w-5 h-5" />
            </a>
          </div>
          <div className="border-t border-white/10 bg-[#0B192C]/80 backdrop-blur-md py-3.5 overflow-hidden">
            <div className="animate-grace-marquee flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-300">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-3 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ASYMMETRIC BENTO GRID — WHO WE ARE & ARBA MINCH ORIGIN */}
      <motion.section
        id="introduction"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-12"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
            {t.intro.label} · Arba Minch Origin
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C] leading-tight">
            {t.intro.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 8-col Dark Featured Bento Card */}
          <div className="lg:col-span-8 bg-[#182333] text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col justify-between overflow-hidden relative">
            <div className="space-y-4 relative z-10 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                Initiated in Arba Minch · Engineered for the World
              </p>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {t.intro.p1} {t.intro.p2}
              </p>
              <p className="font-editorial italic text-xl text-[#7DD3FC]">
                {t.intro.p3}
              </p>
            </div>

            <div className="relative mt-8 -mx-8 sm:-mx-12 -mb-8 sm:-mb-12 h-64 sm:h-72 overflow-hidden">
              <img
                src="/images/arbaminch-skyline-tech.svg"
                alt="Arba Minch twin lakes and global technology network"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#182333] via-transparent to-[#182333]/85" />
              <div className="absolute bottom-6 left-8 right-8 flex flex-wrap items-center justify-between gap-4">
                <PortalLink
                  to="/about"
                  portalLabel="Discover Grace"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
                >
                  <span>{t.intro.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </PortalLink>
                <PortalLink
                  to="/about#vacancies"
                  portalLabel="Open Vacancies"
                  className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] hover:text-[#7DD3FC] inline-flex items-center gap-1.5"
                >
                  <span>Explore Vacancies</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PortalLink>
              </div>
            </div>
          </div>

          {/* Right 4-col Light Stat Bento Card */}
          <div className="lg:col-span-4 bg-[#F2F4F7] text-slate-900 rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD] mb-2">
                Global Delivery
              </p>
              <p className="text-5xl sm:text-7xl font-black text-[#0B192C] font-mono tabular-nums">
                200+
              </p>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Projects, digital products, and trained technology professionals empowered across Ethiopia and beyond.
              </p>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200/80">
              <img
                src="/images/division-software.jpg"
                alt="Grace engineering team"
                className="w-full h-44 object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#0B192C]/85 backdrop-blur-xs px-3.5 py-2 text-xs font-bold text-[#38BDF8] flex items-center justify-between">
                <span>6.02° N, 37.56° E</span>
                <span>Arba Minch HQ</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SECTION 3: CORE BUSINESS AREAS (KINETIC PORTAL CARDS) */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
            {t.divisions.label}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
            {t.divisions.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.divisions.items.map((div, idx) => (
            <motion.div
              key={div.code}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              data-portal-card
              className="group p-4 rounded-3xl bg-white border border-slate-200/80 hover:border-[#0087CD] hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-48 rounded-2xl overflow-hidden bg-[#0B192C] mb-5">
                  <img
                    src={divisionImages[idx]}
                    alt={div.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                </div>
                <div className="px-2 space-y-2.5">
                  <span className="text-xs font-bold tracking-widest text-[#0087CD] uppercase">
                    {div.code}
                  </span>
                  <h3 className="text-xl font-bold text-[#0B192C]">
                    {div.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {div.description}
                  </p>
                </div>
              </div>
              <div className="px-2 pt-5 pb-2">
                <PortalLink
                  to={div.link}
                  portalLabel={div.title}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B192C] group-hover:text-[#0087CD] transition-colors"
                >
                  <span>{t.divisions.learnMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </PortalLink>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 4: OUR SERVICES (VALUE PILLARS & CATEGORY CARDS) */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
              {t.servicesSection.label}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
              {t.servicesSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t.servicesSection.sub}
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <PortalLink
              to="/services"
              portalLabel="All Services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 bg-white text-xs font-bold uppercase tracking-wider text-[#0B192C] hover:border-[#0087CD] hover:text-[#0087CD] transition-colors shrink-0"
            >
              <span>{t.servicesSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </PortalLink>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              data-portal-card
              className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-sky-300/80 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    BADGE_STYLES[idx % BADGE_STYLES.length]
                  }`}
                >
                  <ServiceIcon name={service.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0B192C]">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.short_description}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                <PortalLink
                  to={`/services#${service.slug}`}
                  portalLabel={service.title}
                  className="text-[#0087CD] hover:underline inline-flex items-center gap-1"
                >
                  <span>{t.servicesSection.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PortalLink>
                <PortalLink
                  to={`/contact?category=Software+Development&service=${encodeURIComponent(
                    service.title
                  )}`}
                  portalLabel="Request Quote"
                  className="text-[#0B192C] hover:text-[#0087CD]"
                >
                  {t.servicesSection.requestQuote}
                </PortalLink>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 5: DARK FEATURE BANNER — WHY CHOOSE GRACE */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0B192C] to-slate-950 text-white border border-slate-800 shadow-2xl p-8 sm:p-12 overflow-hidden">
          <div aria-hidden="true" className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#0087CD]/15 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-2xl mb-10 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              {t.whyChoose.label}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              {t.whyChoose.heading}
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.whyChoose.items.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#182333]/90 border border-slate-800 p-6 space-y-3"
              >
                <span className="text-xs font-bold font-mono text-[#38BDF8] tracking-widest">
                  0{idx + 1}
                </span>
                <h3 className="text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 6: FEATURED PROJECTS (SHOWCASE GRID WITH ACCENT BORDERS) */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
              {t.projectsSection.label}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
              {t.projectsSection.heading}
            </h2>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <PortalLink
              to="/projects"
              portalLabel="Projects Portfolio"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B192C] text-[#38BDF8] text-xs font-bold uppercase tracking-wider hover:bg-[#182333] transition-colors shrink-0"
            >
              <span>{t.projectsSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </PortalLink>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 6).map((project, idx) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              data-portal-card
              className={`bg-white rounded-3xl border ${
                CARD_ACCENT_BORDERS[idx % CARD_ACCENT_BORDERS.length]
              } overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="h-48 bg-[#0B192C] overflow-hidden">
                  <img
                    src={project.image_url || '/images/division-software.jpg'}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#F0F6FC] text-[#006CA6] border border-sky-100">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#0B192C]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.short_description}
                  </p>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6">
                <PortalLink
                  to={`/projects/${project.slug}`}
                  portalLabel={project.title}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0087CD] hover:text-[#006CA6]"
                >
                  <span>{t.projectsSection.viewProject}</span>
                  <ArrowRight className="w-4 h-4" />
                </PortalLink>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 7: GRACE SKILL CENTER */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
              {t.skillSection.label}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
              {t.skillSection.heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {t.skillSection.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <PortalLink
              to="/skill-center"
              portalLabel="Skill Center"
              className="px-5 py-2.5 rounded-full border border-slate-200 bg-white text-xs font-bold uppercase tracking-wider text-[#0B192C] hover:border-[#0087CD] hover:text-[#0087CD]"
            >
              {t.skillSection.exploreAll}
            </PortalLink>
            <PortalLink
              to="/skill-center#enroll"
              portalLabel="Enroll Now"
              className="px-5 py-2.5 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#00A8E8]"
            >
              {t.skillSection.register}
            </PortalLink>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.slice(0, 6).map((course) => (
            <motion.div
              key={course.id}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              data-portal-card
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs hover:shadow-xl flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0087CD]">
                    {course.category_name}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                    {course.enrollment_status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0B192C]">
                  {course.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {course.description}
                </p>
                {course.learning_outcomes && course.learning_outcomes.length > 0 && (
                  <ul className="space-y-1.5 pt-1">
                    {course.learning_outcomes.slice(0, 3).map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0087CD] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex flex-wrap gap-3 text-xs text-slate-500 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#0087CD]" />
                    {course.level}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#0087CD]" />
                    {course.training_format}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#0087CD]" />
                    {course.duration}
                  </span>
                </div>
                <PortalLink
                  to={`/skill-center?course=${course.id}#enroll`}
                  portalLabel="Course Enrollment"
                  className="block text-center w-full py-2.5 rounded-full bg-[#0B192C] hover:bg-[#0087CD] hover:text-white text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  {t.nav.enrollNow}
                </PortalLink>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 8 & 9: TRAINING APPROACH & CLIENT PROCESS */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F2F4F7] rounded-3xl border border-slate-200 p-8 sm:p-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
              {t.approach.label}
            </p>
            <h2 className="text-3xl font-bold text-[#0B192C]">
              {t.approach.heading}
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {t.approach.points.map((pt) => (
              <div key={pt} className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-100 shadow-xs">
                <Sparkles className="w-4 h-4 text-[#0087CD] shrink-0" />
                <span className="text-sm font-semibold text-[#0B192C]">{pt}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
              {t.process.label}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B192C]">
              {t.process.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {t.process.steps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-xs hover:shadow-md transition-shadow"
              >
                <span className="font-mono text-2xl font-black text-[#0087CD] tabular-nums">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-[#0B192C]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 10: CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-[#0B192C] to-slate-950 text-white border border-slate-800 shadow-2xl p-10 sm:p-14 text-center space-y-6 overflow-hidden">
          <div aria-hidden="true" className="absolute -top-20 left-1/4 w-64 h-64 rounded-full bg-[#0087CD]/15 blur-3xl pointer-events-none" />
          <div aria-hidden="true" className="absolute -bottom-20 right-1/4 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

          <h2 className="relative text-3xl sm:text-4xl font-bold">
            {t.ctaBanner.heading}
          </h2>
          <p className="relative text-base text-slate-300 max-w-2xl mx-auto">
            {t.ctaBanner.desc}
          </p>
          <div className="relative flex flex-wrap items-center justify-center gap-4 pt-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <PortalLink
                to="/contact?category=Software+Development"
                portalLabel="Start a Project"
                className="inline-block px-7 py-3.5 rounded-full bg-white text-slate-900 text-xs font-bold uppercase tracking-wider shadow-xl transition-colors"
              >
                {t.ctaBanner.startProject}
              </PortalLink>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <PortalLink
                to="/skill-center#enroll"
                portalLabel="Join Training"
                className="inline-block px-7 py-3.5 rounded-full bg-[#0087CD] hover:bg-[#006CA6] text-white text-xs font-bold uppercase tracking-wider shadow-lg transition-colors"
              >
                {t.ctaBanner.joinTraining}
              </PortalLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 11: CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
                Contact Grace
              </p>
              <h2 className="text-3xl font-bold text-[#0B192C]">
                Start a Conversation
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reach out for software projects, IT consulting, digital services, or training inquiries.
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0B192C]">Office Location</p>
                  <p className="text-slate-600">
                    {companyInfo.address || 'Arba Minch & Addis Ababa, Ethiopia'}
                  </p>
                </div>
              </div>
              {companyInfo.email && (
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0B192C]">Email</p>
                    <a href={`mailto:${companyInfo.email}`} className="text-[#0087CD] hover:underline font-medium">
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
              )}
              {companyInfo.phone && (
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0B192C]">Phone</p>
                    <a href={`tel:${companyInfo.phone}`} className="text-[#0087CD] hover:underline font-medium">
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormBlock compact />
          </div>
        </div>
      </section>
    </div>
  );
};
