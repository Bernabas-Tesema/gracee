import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Project } from '../types';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    apiRequest<Project>(`/projects/${slug}/`)
      .then(setProject)
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-24 text-center text-sm text-[#4A627D]">
        Loading project details...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#003E86]">Project Not Found</h1>
        <Link to="/projects" className="text-sm font-semibold text-[#0087CD] hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-[#003E86] text-white py-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Projects</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0087CD]/20 text-[#00A8E8]">
              {project.category}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">{project.title}</h1>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-[#F0F6FC]">
            <img
              src={project.image_url || '/images/division-software.jpg'}
              alt={project.title}
              className="w-full max-h-[460px] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              {project.overview && (
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-bold text-[#003E86]">Project Overview</h2>
                  <p className="text-[#4A627D] leading-relaxed">{project.overview}</p>
                </div>
              )}
              {project.problem && (
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-[#003E86]">Challenge</h2>
                  <p className="text-[#4A627D] leading-relaxed">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-[#003E86]">Solution</h2>
                  <p className="text-[#4A627D] leading-relaxed">{project.solution}</p>
                </div>
              )}
              {project.features && project.features.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-bold text-[#003E86]">Key Features</h2>
                  <ul className="space-y-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[#0D2444]">
                        <CheckCircle2 className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.outcomes && project.outcomes.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-bold text-[#003E86]">Verified Outcomes</h2>
                  <ul className="space-y-2">
                    {project.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-[#0D2444]">
                        <CheckCircle2 className="w-4 h-4 text-[#0087CD] shrink-0 mt-0.5" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F0F6FC] p-6 space-y-4">
                <h3 className="font-display text-base font-bold text-[#003E86]">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || []).map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-3 py-1 rounded-lg bg-white border border-slate-200 text-[#003E86]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0087CD] hover:underline pt-2"
                  >
                    <span>Visit Live Platform</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <div className="pt-4 border-t border-slate-200">
                  <Link
                    to={`/contact?category=Software+Development&service=${encodeURIComponent(
                      project.title
                    )}`}
                    className="block text-center w-full py-2.5 rounded-xl bg-[#0087CD] hover:bg-[#006CA6] text-white text-sm font-semibold"
                  >
                    Build a Similar Solution
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
