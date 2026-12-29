import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  GraduationCap,
  HelpCircle,
  Layers,
  Send,
  Users,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Course, CourseCategory, Trainer } from '../types';
import { ServiceIcon } from '../components/ServiceIcon';
import { useLanguage } from '../context/LanguageContext';

const FAQS = [
  {
    q: 'How are course schedules and fees shared?',
    a: 'Schedules, cohort start dates, and tuition details are published by the Grace Skill Center administration as each cohort opens. Submit a registration or inquiry form to receive verified cohort details directly.',
  },
  {
    q: 'Do I need prior coding experience for beginner tracks?',
    a: 'No prior programming experience is required for our Beginner-level tracks. Our instructors guide you step by step with practical, hands-on exercises.',
  },
  {
    q: 'Are training programs available online or in-person?',
    a: 'Depending on the course, we offer In-Person, Online, and Hybrid formats. You can select your preferred format in the registration form below.',
  },
  {
    q: 'Can organizations request customized team training?',
    a: 'Yes. Through our Professional & Institutional Training track, we design tailored programs for schools, companies, and NGOs.',
  },
];

export const SkillCenterPage: React.FC = () => {
  const { lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const [categories, setCategories] = useState<CourseCategory[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [activeCat, setActiveCat] = useState<number | 'all'>('all');

  const initialCourseId = searchParams.get('course') || '';
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    course: initialCourseId,
    preferred_format: 'In-Person',
    experience_level: 'Beginner',
    message: '',
    _website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    apiRequest<CourseCategory[]>('/course-categories/').then(setCategories).catch(() => {});
    apiRequest<Course[]>('/courses/').then(setCourses).catch(() => {});
    apiRequest<Trainer[]>('/trainers/').then(setTrainers).catch(() => {});
  }, []);

  useEffect(() => {
    if (initialCourseId) {
      setForm((prev) => ({ ...prev, course: initialCourseId }));
    }
  }, [initialCourseId]);

  const filteredCourses =
    activeCat === 'all' ? courses : courses.filter((c) => c.category === activeCat);

  const handleSelectCourseForEnroll = (courseId: number) => {
    setForm((prev) => ({ ...prev, course: String(courseId) }));
    const el = document.getElementById('enroll');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.phone.trim() || !form.email.trim()) {
      setSubmitStatus('error');
      setErrorMsg('Please fill in your full name, phone number, and email address.');
      return;
    }

    setSubmitting(true);
    setSubmitStatus('idle');
    setErrorMsg('');

    try {
      await apiRequest('/registrations/', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          course: form.course ? Number(form.course) : null,
        }),
      });
      setSubmitStatus('success');
      setForm({
        full_name: '',
        phone: '',
        email: '',
        course: '',
        preferred_format: 'In-Person',
        experience_level: 'Beginner',
        message: '',
        _website: '',
      });
    } catch (err) {
      setSubmitStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit registration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#003E86] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-1.5">
            Grace Skill Center
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold max-w-3xl">
            Learn Skills. Build Your Future.
          </h1>
        </div>
      </section>

      {/* Category Filter + Courses */}
      <section className="py-16 bg-[#F0F6FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setActiveCat('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeCat === 'all'
                  ? 'bg-[#003E86] text-white'
                  : 'bg-white border border-slate-200 text-[#0D2444] hover:border-[#0087CD]'
              }`}
            >
              All Programs
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeCat === cat.id
                    ? 'bg-[#0087CD] text-white'
                    : 'bg-white border border-slate-200 text-[#0D2444] hover:border-[#0087CD]'
                }`}
              >
                <ServiceIcon name={cat.icon} className="w-3.5 h-3.5" />
                <span>{lang === 'am' && cat.name_am ? cat.name_am : cat.name}</span>
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0087CD]">
                      {course.category_name}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#00A8E8]/15 text-[#0077B6]">
                      {course.enrollment_status}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#003E86]">
                    {lang === 'am' && course.title_am ? course.title_am : course.title}
                  </h2>
                  <p className="text-sm text-[#4A627D] leading-relaxed">{course.description}</p>

                  {course.learning_outcomes && course.learning_outcomes.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#003E86]">
                        Learning Outcomes
                      </p>
                      {course.learning_outcomes.map((o) => (
                        <div key={o} className="flex items-start gap-2 text-xs text-[#0D2444]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8] shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="grid grid-cols-1 gap-1.5 text-xs text-[#4A627D]">
                    <span className="inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-[#0087CD]" />
                      Level: {course.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0087CD]" />
                      Format: {course.training_format}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0087CD]" />
                      Duration: {course.duration}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectCourseForEnroll(course.id)}
                    className="w-full py-2.5 rounded-xl bg-[#003E86] hover:bg-[#0087CD] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Register for This Course
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      {trainers.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">
                Instructors &amp; Mentors
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#003E86]">
                Guided by Practical Industry Faculty
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trainers.map((tr) => (
                <div
                  key={tr.id}
                  className="rounded-2xl border border-slate-200 p-6 flex items-start gap-4 bg-[#F0F6FC]/50"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#003E86] text-white flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 text-[#00A8E8]" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-[#003E86]">{tr.name}</h3>
                    <p className="text-xs font-semibold text-[#0087CD]">{tr.role}</p>
                    <p className="text-sm text-[#4A627D] leading-relaxed">{tr.bio}</p>
                    {tr.expertise && tr.expertise.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {tr.expertise.map((exp) => (
                          <span
                            key={exp}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#0D2444]"
                          >
                            {exp}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enrollment Form */}
      <section id="enroll" className="py-20 bg-[#F0F6FC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8]">
              Course Enrollment
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#003E86]">
              Register for Training
            </h2>
            <p className="text-sm text-[#4A627D]">
              Complete the form below to apply or request upcoming cohort schedules.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            {submitStatus === 'success' ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#00A8E8]/15 text-[#00A8E8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#003E86]">
                  Registration Confirmed
                </h3>
                <p className="text-sm text-[#4A627D] max-w-md mx-auto">
                  Thank you for registering with Grace Skill Center. Our training coordinator has recorded your application and will contact you with cohort schedule details.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus('idle')}
                  className="px-5 py-2.5 rounded-xl bg-[#003E86] text-white text-sm font-semibold cursor-pointer"
                >
                  Submit Another Registration
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                    <label htmlFor="enroll-name" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="enroll-name"
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enroll-phone" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="enroll-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+251 ..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enroll-email" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="enroll-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                    />
                  </div>
                  <div>
                    <label htmlFor="enroll-course" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                      Selected Course
                    </label>
                    <select
                      id="enroll-course"
                      value={form.course}
                      onChange={(e) => setForm({ ...form, course: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                    >
                      <option value="">General Training Inquiry</option>
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enroll-format" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                      Preferred Training Format
                    </label>
                    <select
                      id="enroll-format"
                      value={form.preferred_format}
                      onChange={(e) => setForm({ ...form, preferred_format: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                    >
                      <option value="In-Person">In-Person</option>
                      <option value="Online">Online</option>
                      <option value="Hybrid">Hybrid (In-Person &amp; Online)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="enroll-level" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                      Education or Experience Level
                    </label>
                    <select
                      id="enroll-level"
                      value={form.experience_level}
                      onChange={(e) => setForm({ ...form, experience_level: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                    >
                      <option value="Beginner">Beginner / No Prior Experience</option>
                      <option value="Student">University / College Student</option>
                      <option value="Graduate">Recent Graduate</option>
                      <option value="Working Professional">Working Professional</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enroll-message" className="block text-xs font-semibold text-[#003E86] uppercase tracking-wider mb-1.5">
                    Additional Message
                  </label>
                  <textarea
                    id="enroll-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your learning goals or preferred schedule..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0087CD]/30 focus:border-[#0087CD]"
                  />
                </div>

                {submitStatus === 'error' && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0087CD] hover:bg-[#006CA6] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Registration'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#003E86]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-200 p-6 space-y-2">
                <div className="flex items-start gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#0087CD] shrink-0 mt-1" />
                  <h3 className="font-display text-base font-bold text-[#003E86]">{f.q}</h3>
                </div>
                <p className="text-sm text-[#4A627D] leading-relaxed pl-6">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
