import React, { useEffect, useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Service, ServiceCategory } from '../types';
import { ServiceIcon } from '../components/ServiceIcon';
import { ContactFormBlock } from '../components/ContactFormBlock';
import { useLanguage } from '../context/LanguageContext';

export const ServicesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    apiRequest<ServiceCategory[]>('/service-categories/').then(setCategories).catch(() => {});
    apiRequest<Service[]>('/services/').then(setServices).catch(() => {});
  }, []);

  const handleConsultClick = (title: string) => {
    setSelectedService(title);
    const el = document.getElementById('service-inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <section className="bg-[#003E86] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-1.5">
            Our Services
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold max-w-3xl">
            End-to-End Technology, AI &amp; Digital Services
          </h1>
        </div>
      </section>

      {/* Grouped by Category */}
      <div className="py-16 bg-[#F0F6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {categories.map((cat) => {
            const catServices = services.filter((s) => s.category === cat.id);
            if (catServices.length === 0) return null;
            return (
              <div key={cat.id} className="space-y-8">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#003E86]">
                    {lang === 'am' && cat.name_am ? cat.name_am : cat.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#4A627D] mt-2 max-w-3xl">
                    {lang === 'am' && cat.description_am ? cat.description_am : cat.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {catServices.map((service) => (
                    <div
                      key={service.id}
                      id={service.slug}
                      className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between space-y-6"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="w-12 h-12 rounded-xl bg-[#F0F6FC] text-[#0087CD] flex items-center justify-center shrink-0">
                            <ServiceIcon name={service.icon} className="w-6 h-6" />
                          </div>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#003E86]">
                          {lang === 'am' && service.title_am ? service.title_am : service.title}
                        </h3>
                        <p className="text-sm text-[#4A627D] leading-relaxed">
                          {service.detailed_description || service.short_description}
                        </p>

                        {service.offerings && service.offerings.length > 0 && (
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#003E86] mb-2">
                              Key Capabilities
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {service.offerings.map((item) => (
                                <div key={item} className="flex items-start gap-2 text-xs text-[#0D2444]">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {service.benefits && service.benefits.length > 0 && (
                          <div className="rounded-xl bg-[#F0F6FC] p-4 space-y-1.5">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#0087CD]">
                              Customer Benefits
                            </p>
                            {service.benefits.map((b) => (
                              <p key={b} className="text-xs text-[#4A627D]">• {b}</p>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleConsultClick(service.title)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0087CD] hover:bg-[#006CA6] text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>Request a Consultation</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Inquiry Form */}
      <section id="service-inquiry" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
              Request a Consultation
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#003E86]">
              Tell Us Which Service You Need
            </h2>
            {selectedService && (
              <p className="text-sm font-medium text-[#00A8E8]">
                Selected service: {selectedService}
              </p>
            )}
          </div>
          <ContactFormBlock
            key={selectedService}
            defaultCategory="Software Development"
            defaultService={selectedService}
          />
        </div>
      </section>
    </div>
  );
};
