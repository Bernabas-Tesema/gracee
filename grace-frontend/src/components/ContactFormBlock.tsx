import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Send, MessageSquare } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { useSite } from '../context/SiteContext';

interface ContactFormBlockProps {
  defaultCategory?: string;
  defaultService?: string;
  compact?: boolean;
}

const CATEGORIES = [
  'General Inquiries',
  'Software Development',
  'IT Consulting',
  'Training Registration',
  'Technology Products',
  'Logistics and Delivery',
];

export const ContactFormBlock: React.FC<ContactFormBlockProps> = ({
  defaultCategory = 'General Inquiries',
  defaultService = '',
  compact = false,
}) => {
  const { companyInfo } = useSite();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    category: defaultCategory,
    service_interest: defaultService,
    message: '',
    _website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim() || form.message.trim().length < 10) {
      setStatus('error');
      setErrorMsg('Please provide your name, a valid email, and a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    setStatus('idle');
    setErrorMsg('');

    try {
      await apiRequest('/inquiries/', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setStatus('success');
      setForm({
        full_name: '',
        email: '',
        phone: '',
        subject: '',
        category: defaultCategory,
        service_interest: defaultService,
        message: '',
        _website: '',
      });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
      {status === 'success' ? (
        <div className="py-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#00A8E8]/15 text-[#00A8E8] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="font-display text-2xl font-bold text-[#003E86]">
            Inquiry Received
          </h3>
          <p className="text-sm text-[#4A627D] max-w-md mx-auto">
            Thank you for reaching out to Grace Software Development &amp; Skill Center PLC. Our team has received your message and will respond shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="px-5 py-2.5 rounded-xl bg-[#003E86] text-white text-sm font-semibold hover:bg-[#004B9E] transition-colors cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Honeypot field for spam protection */}
          <input
            type="text"
            name="_website"
            value={form._website}
            onChange={(e) => setForm({ ...form, _website: e.target.value })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                Phone / WhatsApp
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+251 ..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
              />
            </div>
            <div>
              <label htmlFor="contact-category" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                Inquiry Category
              </label>
              <select
                id="contact-category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!compact && (
            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can Grace help you?"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
              />
            </div>
          )}

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
              Message / Project Brief *
            </label>
            <textarea
              id="contact-message"
              rows={compact ? 3 : 4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us about your project, training interest, or inquiry..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0087CD] hover:bg-[#006CA6] disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
            </button>

            {companyInfo.whatsapp && (
              <a
                href={`https://wa.me/${companyInfo.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#00A8E8]/40 text-[#00A8E8] hover:bg-[#00A8E8]/10 text-sm font-semibold transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
          </div>
        </form>
      )}
    </div>
  );
};
