import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';

const FILTER_CATEGORIES = [
  'All',
  'Web Development',
  'Mobile Development',
  'AI & Data',
  'Business Systems',
  'Digital Platforms',
  'Creative Services',
];

export const ProjectsPage: React.FC = () => {
  const { lang } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    apiRequest<Project[]>('/projects/').then(setProjects).catch(() => {});
  }, []);

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div>
      <section className="bg-[#003E86] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-1.5">
            Projects &amp; Portfolio
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold max-w-3xl">
            Turning Ideas Into Digital Solutions
          </h1>
        </div>
      </section>

      <section className="py-16 bg-[#F0F6FC] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {FILTER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#0087CD] text-white'
                    : 'bg-white border border-slate-200 text-[#0D2444] hover:border-[#0087CD]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-sm text-[#4A627D]">
              No published projects in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="h-52 bg-[#003E86] overflow-hidden">
                      <img
                        src={project.image_url || '/images/division-software.jpg'}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F0F6FC] text-[#0087CD]">
                        {project.category}
                      </span>
                      <h2 className="font-display text-xl font-bold text-[#003E86]">
                        {lang === 'am' && project.title_am ? project.title_am : project.title}
                      </h2>
                      <p className="text-sm text-[#4A627D] leading-relaxed">
                        {lang === 'am' && project.short_description_am
                          ? project.short_description_am
                          : project.short_description}
                      </p>
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-[#0D2444]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087CD] hover:text-[#006CA6]"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
