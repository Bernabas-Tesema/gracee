import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ContactFormBlock } from '../components/ContactFormBlock';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { companyInfo } = useSite();
  const defaultCategory = searchParams.get('category') || 'General Inquiries';
  const defaultService = searchParams.get('service') || '';

  return (
    <div>
      <section className="bg-[#003E86] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-1.5">
            Contact Us
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold max-w-3xl">
            Let&apos;s Build Something Great Together
          </h1>
        </div>
      </section>

      <section className="py-16 bg-[#F0F6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-5 shadow-sm">
              <h2 className="font-display text-xl font-bold text-[#003E86]">
                Company Contact Information
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#003E86]">Office Address</p>
                    <p className="text-[#4A627D]">
                      {companyInfo.address || 'Addis Ababa, Ethiopia'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#003E86]">Working Hours</p>
                    <p className="text-[#4A627D]">
                      {companyInfo.working_hours || 'Monday – Saturday, 8:30 AM – 5:30 PM EAT'}
                    </p>
                  </div>
                </div>
                {companyInfo.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#003E86]">Email</p>
                      <a href={`mailto:${companyInfo.email}`} className="text-[#0087CD] hover:underline">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                )}
                {companyInfo.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#0087CD] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#003E86]">Phone</p>
                      <a href={`tel:${companyInfo.phone}`} className="text-[#0087CD] hover:underline">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>
                )}
                {companyInfo.whatsapp && (
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-[#00A8E8] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#003E86]">WhatsApp</p>
                      <a
                        href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#00A8E8] font-semibold hover:underline"
                      >
                        {companyInfo.whatsapp}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {companyInfo.google_maps_url && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm h-64">
                <iframe
                  title="Grace Office Location Map"
                  src={companyInfo.google_maps_url}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <ContactFormBlock
              key={`${defaultCategory}-${defaultService}`}
              defaultCategory={defaultCategory}
              defaultService={defaultService}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
