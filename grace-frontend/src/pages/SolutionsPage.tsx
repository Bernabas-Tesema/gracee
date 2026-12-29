import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2, GraduationCap, Landmark, Rocket } from 'lucide-react';

const SEGMENTS = [
  {
    icon: Building2,
    badge: 'For Businesses',
    title: 'Commercial & Enterprise Growth',
    desc: 'Streamline daily operations, sales, inventory, and delivery workflows with tailored software and data intelligence.',
    items: [
      'Business management systems',
      'Inventory and sales systems',
      'Delivery management',
      'Websites and e-commerce',
      'Business automation',
      'Data intelligence',
    ],
  },
  {
    icon: GraduationCap,
    badge: 'For Educational Institutions',
    title: 'Schools, Colleges & Training Centers',
    desc: 'Modernize academic administration, digital learning delivery, and institutional technology literacy.',
    items: [
      'School management systems',
      'Learning platforms',
      'Educational applications',
      'Digital literacy programs',
      'Institutional training',
    ],
  },
  {
    icon: Rocket,
    badge: 'For Entrepreneurs & Startups',
    title: 'From Idea to Launch',
    desc: 'Validate your product concept quickly with clean UI/UX design, MVP engineering, and technical advisory.',
    items: [
      'MVP development',
      'Mobile applications',
      'Websites',
      'Product design',
      'Technical consulting',
    ],
  },
  {
    icon: Landmark,
    badge: 'For Organizations',
    title: 'NGOs, Institutions & Public Sector',
    desc: 'Build resilient enterprise systems, modernize legacy workflows, and upskill your staff.',
    items: [
      'Enterprise software',
      'Digital transformation',
      'IT consulting',
      'Custom training',
      'Data management',
    ],
  },
];

export const SolutionsPage: React.FC = () => {
  return (
    <div>
      <section className="bg-[#003E86] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-1.5">
            Solutions
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold max-w-3xl">
            Tailored Digital Solutions by Organization Type
          </h1>
        </div>
      </section>

      <section className="py-20 bg-[#F0F6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SEGMENTS.map((seg) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.badge}
                className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F6FC] text-xs font-bold text-[#0087CD]">
                    <Icon className="w-4 h-4" />
                    <span>{seg.badge}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#003E86]">{seg.title}</h2>
                  <p className="text-sm text-[#4A627D] leading-relaxed">{seg.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {seg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#0D2444]">
                        <CheckCircle2 className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <Link
                    to={`/contact?category=IT+Consulting&service=${encodeURIComponent(seg.badge)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0087CD] hover:text-[#006CA6]"
                  >
                    <span>Discuss Your Solution</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
