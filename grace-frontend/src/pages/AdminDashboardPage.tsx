import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Building,
  CheckCircle2,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Newspaper,
  Package,
  Plus,
  Settings,
  Shield,
  Trash2,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';
import {
  apiRequest,
  clearStoredTokens,
  getStoredToken,
  setStoredTokens,
} from '../lib/api';
import type {
  AdminUser,
  BlogPost,
  CompanyInfo,
  Course,
  CourseCategory,
  DashboardOverview,
  Inquiry,
  MediaAsset,
  Product,
  Project,
  Service,
  StudentRegistration,
  Testimonial,
  Trainer,
} from '../types';
import { GraceLogo } from '../components/GraceLogo';
import { useSite } from '../context/SiteContext';

type TabKey =
  | 'overview'
  | 'services'
  | 'projects'
  | 'courses'
  | 'categories'
  | 'registrations'
  | 'trainers'
  | 'inquiries'
  | 'products'
  | 'testimonials'
  | 'blog'
  | 'media'
  | 'company';

export const AdminDashboardPage: React.FC = () => {
  const { refreshCompanyInfo } = useSite();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [toast, setToast] = useState('');

  // Data states
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseCats, setCourseCats] = useState<CourseCategory[]>([]);
  const [registrations, setRegistrations] = useState<StudentRegistration[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [company, setCompany] = useState<CompanyInfo | null>(null);

  // Quick-create states
  const [newService, setNewService] = useState({ title: '', slug: '', short_description: '', icon: 'Code2' });
  const [newProject, setNewProject] = useState({ title: '', slug: '', category: 'Web Development', short_description: '' });
  const [newCourse, setNewCourse] = useState({ title: '', slug: '', category: '', description: '', duration: 'Configurable by Admin', level: 'Beginner', training_format: 'Hybrid (In-Person & Online)', enrollment_status: 'Inquiry Open' });
  const [newCat, setNewCat] = useState({ name: '', slug: '', description: '' });
  const [newTrainer, setNewTrainer] = useState({ name: '', role: '', bio: '' });
  const [newProduct, setNewProduct] = useState({ name: '', slug: '', category: 'Computer & IT Equipment', description: '', price: '', availability: 'Inquire for Availability' });
  const [newTestimonial, setNewTestimonial] = useState({ author_name: '', author_role: '', organization: '', quote: '', is_published: true });
  const [newPost, setNewPost] = useState({ title: '', slug: '', category: 'Announcement', summary: '', content: '' });
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaFile, setMediaFile] = useState<File | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadAllData = async () => {
    try {
      const [ov, srv, prj, crs, cats, reg, trn, inq, prd, tst, blg, med, cmp] =
        await Promise.all([
          apiRequest<DashboardOverview>('/dashboard/overview/', {}, true),
          apiRequest<Service[]>('/services/?all=1', {}, true),
          apiRequest<Project[]>('/projects/?all=1', {}, true),
          apiRequest<Course[]>('/courses/?all=1', {}, true),
          apiRequest<CourseCategory[]>('/course-categories/', {}, true),
          apiRequest<StudentRegistration[]>('/registrations/', {}, true).catch(() => []),
          apiRequest<Trainer[]>('/trainers/?all=1', {}, true),
          apiRequest<Inquiry[]>('/inquiries/', {}, true).catch(() => []),
          apiRequest<Product[]>('/products/?all=1', {}, true),
          apiRequest<Testimonial[]>('/testimonials/?all=1', {}, true),
          apiRequest<BlogPost[]>('/blog-posts/?all=1', {}, true),
          apiRequest<MediaAsset[]>('/media/', {}, true),
          apiRequest<CompanyInfo>('/company-info/', {}, true),
        ]);
      setOverview(ov);
      setServices(srv);
      setProjects(prj);
      setCourses(crs);
      setCourseCats(cats);
      setRegistrations(reg);
      setTrainers(trn);
      setInquiries(inq);
      setProducts(prd);
      setTestimonials(tst);
      setPosts(blg);
      setMediaAssets(med);
      setCompany(cmp);
    } catch {
      // handled per tab
    }
  };

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }
    apiRequest<AdminUser>('/auth/me/', {}, true)
      .then((u) => {
        setUser(u);
        loadAllData();
      })
      .catch(() => clearStoredTokens())
      .finally(() => setCheckingAuth(false));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const tokens = await apiRequest<{ access: string; refresh: string }>('/auth/login/', {
        method: 'POST',
        body: JSON.stringify(loginForm),
      });
      setStoredTokens(tokens.access, tokens.refresh);
      const u = await apiRequest<AdminUser>('/auth/me/', {}, true);
      setUser(u);
      loadAllData();
    } catch {
      setLoginError('Invalid username or password.');
    }
  };

  const handleLogout = () => {
    clearStoredTokens();
    setUser(null);
  };

  const roleAllowed = (roles: AdminUser['role'][]) => {
    if (!user) return false;
    if (user.role === 'super_admin') return true;
    return roles.includes(user.role);
  };

  if (checkingAuth) {
    return <div className="p-16 text-center text-sm text-[#4A627D]">Checking session...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] bg-[#F0F6FC] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="flex justify-center">
              <GraceLogo variant="dark" showSubtext />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#003E86] pt-2">
              Admin Dashboard Sign In
            </h1>
            <p className="text-xs text-[#4A627D]">
              Role-based access for Super Admin, Content Manager, Training Manager, and Staff.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#003E86] uppercase mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={loginForm.username}
                onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#003E86] uppercase mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                placeholder="••••••••"
              />
            </div>
            {loginError && (
              <p className="text-xs font-medium text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0087CD] hover:bg-[#006CA6] text-white text-sm font-semibold cursor-pointer"
            >
              Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navTabs: { key: TabKey; label: string; icon: React.ElementType; roles: AdminUser['role'][] }[] = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard, roles: ['super_admin', 'content_manager', 'training_manager', 'staff'] },
    { key: 'inquiries', label: 'Inquiries', icon: Inbox, roles: ['super_admin', 'content_manager', 'training_manager', 'staff'] },
    { key: 'registrations', label: 'Student Registrations', icon: UserCheck, roles: ['super_admin', 'training_manager', 'staff'] },
    { key: 'services', label: 'Services', icon: Wrench, roles: ['super_admin', 'content_manager'] },
    { key: 'projects', label: 'Projects', icon: FolderKanban, roles: ['super_admin', 'content_manager'] },
    { key: 'courses', label: 'Courses', icon: BookOpen, roles: ['super_admin', 'training_manager', 'content_manager'] },
    { key: 'categories', label: 'Course Categories', icon: Settings, roles: ['super_admin', 'training_manager', 'content_manager'] },
    { key: 'trainers', label: 'Trainers', icon: Users, roles: ['super_admin', 'training_manager', 'content_manager'] },
    { key: 'products', label: 'Products', icon: Package, roles: ['super_admin', 'content_manager'] },
    { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, roles: ['super_admin', 'content_manager'] },
    { key: 'blog', label: 'Blog & News', icon: Newspaper, roles: ['super_admin', 'content_manager'] },
    { key: 'media', label: 'Media Library', icon: ImageIcon, roles: ['super_admin', 'content_manager', 'training_manager'] },
    { key: 'company', label: 'Company & Contact', icon: Building, roles: ['super_admin', 'content_manager'] },
  ];

  return (
    <div className="min-h-screen bg-[#F0F6FC]">
      {/* Top Bar */}
      <div className="bg-[#003E86] text-white px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-[#00A8E8]" />
          <div>
            <p className="font-display font-bold text-sm">GRACE Admin Portal</p>
            <p className="text-xs text-slate-300">
              Signed in as <span className="font-semibold text-white">{user.full_name}</span> · Role:{' '}
              <span className="uppercase text-[#00A8E8] font-semibold">{user.role.replace('_', ' ')}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#003E86] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4 text-[#00A8E8]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-1 bg-white rounded-2xl border border-slate-200 p-3 h-fit">
          {navTabs
            .filter((t) => roleAllowed(t.roles))
            .map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    activeTab === tab.key
                      ? 'bg-[#0087CD] text-white'
                      : 'text-[#0D2444] hover:bg-[#F0F6FC]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && overview && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#003E86]">Dashboard Overview</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Services', value: overview.services_count },
                  { label: 'Projects', value: overview.projects_count },
                  { label: 'Courses', value: overview.courses_count },
                  { label: 'Products', value: overview.products_count },
                  { label: 'Registrations', value: overview.registrations_count },
                  { label: 'Pending Regs', value: overview.pending_registrations },
                  { label: 'Inquiries', value: overview.inquiries_count },
                  { label: 'New Inquiries', value: overview.new_inquiries },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-5">
                    <p className="text-xs font-semibold text-[#4A627D]">{stat.label}</p>
                    <p className="font-display text-3xl font-extrabold text-[#003E86] mt-1">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#003E86]">Client Inquiries</h2>
              {inquiries.length === 0 ? (
                <p className="text-sm text-[#4A627D]">No inquiries submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-sm text-[#003E86]">
                            {inq.full_name} · <span className="text-[#0087CD]">{inq.category}</span>
                          </p>
                          <p className="text-xs text-[#4A627D]">
                            {inq.email} {inq.phone ? `· ${inq.phone}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status || 'new'}
                            onChange={async (e) => {
                              await apiRequest(`/inquiries/${inq.id}/`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status: e.target.value }),
                              }, true);
                              loadAllData();
                              notify('Inquiry status updated');
                            }}
                            className="text-xs border border-slate-300 rounded-lg px-2 py-1"
                          >
                            <option value="new">New</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                          </select>
                          <button
                            type="button"
                            onClick={async () => {
                              await apiRequest(`/inquiries/${inq.id}/`, { method: 'DELETE' }, true);
                              loadAllData();
                              notify('Inquiry deleted');
                            }}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-[#0D2444]">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* STUDENT REGISTRATIONS */}
          {activeTab === 'registrations' && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#003E86]">Student Registrations</h2>
              {registrations.length === 0 ? (
                <p className="text-sm text-[#4A627D]">No student registrations yet.</p>
              ) : (
                <div className="space-y-3">
                  {registrations.map((reg) => (
                    <div key={reg.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold text-sm text-[#003E86]">
                            {reg.full_name} ·{' '}
                            <span className="text-[#00A8E8]">
                              {reg.course_title || reg.course_name_snapshot || 'General Training'}
                            </span>
                          </p>
                          <p className="text-xs text-[#4A627D]">
                            {reg.email} · {reg.phone} · {reg.preferred_format} · {reg.experience_level}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={reg.status || 'pending'}
                            onChange={async (e) => {
                              await apiRequest(`/registrations/${reg.id}/`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status: e.target.value }),
                              }, true);
                              loadAllData();
                              notify('Registration status updated');
                            }}
                            className="text-xs border border-slate-300 rounded-lg px-2 py-1"
                          >
                            <option value="pending">Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="enrolled">Enrolled</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={async () => {
                              await apiRequest(`/registrations/${reg.id}/`, { method: 'DELETE' }, true);
                              loadAllData();
                              notify('Registration removed');
                            }}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      {reg.message && <p className="text-xs text-[#4A627D]">{reg.message}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Service</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/services/', { method: 'POST', body: JSON.stringify(newService) }, true);
                    setNewService({ title: '', slug: '', short_description: '', icon: 'Code2' });
                    loadAllData();
                    notify('Service added');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Service Title" value={newService.title} onChange={(e) => setNewService({ ...newService, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Slug (e.g. cloud-devops)" value={newService.slug} onChange={(e) => setNewService({ ...newService, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Short Description" value={newService.short_description} onChange={(e) => setNewService({ ...newService, short_description: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Service
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Existing Services ({services.length})</h2>
                {services.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm text-[#003E86]">{s.title}</p>
                      <p className="text-xs text-[#4A627D]">{s.short_description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/services/${s.id}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Service deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Project</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/projects/', { method: 'POST', body: JSON.stringify(newProject) }, true);
                    setNewProject({ title: '', slug: '', category: 'Web Development', short_description: '' });
                    loadAllData();
                    notify('Project added');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Project Title" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Slug (e.g. school-portal)" value={newProject.slug} onChange={(e) => setNewProject({ ...newProject, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <select value={newProject.category} onChange={(e) => setNewProject({ ...newProject, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                    <option>Web Development</option>
                    <option>Mobile Development</option>
                    <option>AI &amp; Data</option>
                    <option>Business Systems</option>
                    <option>Digital Platforms</option>
                    <option>Creative Services</option>
                  </select>
                  <input required placeholder="Short Description" value={newProject.short_description} onChange={(e) => setNewProject({ ...newProject, short_description: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Projects ({projects.length})</h2>
                {projects.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm text-[#003E86]">{p.title} · <span className="text-[#0087CD]">{p.category}</span></p>
                      <p className="text-xs text-[#4A627D]">{p.short_description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/projects/${p.slug}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Project deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COURSES */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Course</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/courses/', {
                      method: 'POST',
                      body: JSON.stringify({ ...newCourse, category: Number(newCourse.category || courseCats[0]?.id) }),
                    }, true);
                    setNewCourse({ title: '', slug: '', category: '', description: '', duration: 'Configurable by Admin', level: 'Beginner', training_format: 'Hybrid (In-Person & Online)', enrollment_status: 'Inquiry Open' });
                    loadAllData();
                    notify('Course added');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Course Title" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Slug" value={newCourse.slug} onChange={(e) => setNewCourse({ ...newCourse, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <select value={newCourse.category} onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                    {courseCats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <input required placeholder="Duration (admin-managed)" value={newCourse.duration} onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Course Description" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Course
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Courses ({courses.length})</h2>
                {courses.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200 gap-3">
                    <div>
                      <p className="font-semibold text-sm text-[#003E86]">{c.title}</p>
                      <p className="text-xs text-[#4A627D]">{c.category_name} · {c.duration} · {c.enrollment_status}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/courses/${c.id}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Course deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COURSE CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Course Category</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/course-categories/', { method: 'POST', body: JSON.stringify(newCat) }, true);
                    setNewCat({ name: '', slug: '', description: '' });
                    loadAllData();
                    notify('Category added');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Category Name" value={newCat.name} onChange={(e) => setNewCat({ ...newCat, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Slug" value={newCat.slug} onChange={(e) => setNewCat({ ...newCat, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input placeholder="Description" value={newCat.description} onChange={(e) => setNewCat({ ...newCat, description: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Category
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                {courseCats.map((cc) => (
                  <div key={cc.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                    <span className="font-semibold text-sm text-[#003E86]">{cc.name}</span>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/course-categories/${cc.id}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Category deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TRAINERS */}
          {activeTab === 'trainers' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Trainer Profile</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/trainers/', { method: 'POST', body: JSON.stringify(newTrainer) }, true);
                    setNewTrainer({ name: '', role: '', bio: '' });
                    loadAllData();
                    notify('Trainer added');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Name" value={newTrainer.name} onChange={(e) => setNewTrainer({ ...newTrainer, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Role" value={newTrainer.role} onChange={(e) => setNewTrainer({ ...newTrainer, role: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input placeholder="Bio" value={newTrainer.bio} onChange={(e) => setNewTrainer({ ...newTrainer, bio: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Trainer
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                {trainers.map((tr) => (
                  <div key={tr.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm text-[#003E86]">{tr.name}</p>
                      <p className="text-xs text-[#4A627D]">{tr.role}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/trainers/${tr.id}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Trainer deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Product</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/products/', {
                      method: 'POST',
                      body: JSON.stringify({ ...newProduct, price: newProduct.price ? newProduct.price : null }),
                    }, true);
                    setNewProduct({ name: '', slug: '', category: 'Computer & IT Equipment', description: '', price: '', availability: 'Inquire for Availability' });
                    loadAllData();
                    notify('Product added');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Slug" value={newProduct.slug} onChange={(e) => setNewProduct({ ...newProduct, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Category" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input placeholder="Price (optional ETB)" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Add Product
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                {products.map((pr) => (
                  <div key={pr.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm text-[#003E86]">{pr.name}</p>
                      <p className="text-xs text-[#4A627D]">{pr.category} · {pr.availability}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/products/${pr.id}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Product deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Add Verified Testimonial</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/testimonials/', { method: 'POST', body: JSON.stringify(newTestimonial) }, true);
                    setNewTestimonial({ author_name: '', author_role: '', organization: '', quote: '', is_published: true });
                    loadAllData();
                    notify('Testimonial saved');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Author Name" value={newTestimonial.author_name} onChange={(e) => setNewTestimonial({ ...newTestimonial, author_name: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input placeholder="Role / Organization" value={newTestimonial.organization} onChange={(e) => setNewTestimonial({ ...newTestimonial, organization: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <textarea required placeholder="Verified Quote" value={newTestimonial.quote} onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Save Testimonial
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                {testimonials.length === 0 ? (
                  <p className="text-sm text-[#4A627D]">No testimonials published yet.</p>
                ) : (
                  testimonials.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                      <div>
                        <p className="font-semibold text-sm text-[#003E86]">{t.author_name} ({t.organization})</p>
                        <p className="text-xs text-[#4A627D]">{t.quote}</p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/testimonials/${t.id}/`, { method: 'DELETE' }, true);
                          loadAllData();
                          notify('Testimonial deleted');
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* BLOG POSTS */}
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Publish Announcement / Blog Post</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await apiRequest('/blog-posts/', { method: 'POST', body: JSON.stringify(newPost) }, true);
                    setNewPost({ title: '', slug: '', category: 'Announcement', summary: '', content: '' });
                    loadAllData();
                    notify('Post published');
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input required placeholder="Post Title" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Slug" value={newPost.slug} onChange={(e) => setNewPost({ ...newPost, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input required placeholder="Summary" value={newPost.summary} onChange={(e) => setNewPost({ ...newPost, summary: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <textarea required rows={3} placeholder="Content" value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    <Plus className="w-4 h-4" /> Publish Post
                  </button>
                </form>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                {posts.map((bp) => (
                  <div key={bp.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                    <div>
                      <p className="font-semibold text-sm text-[#003E86]">{bp.title}</p>
                      <p className="text-xs text-[#4A627D]">{bp.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiRequest(`/blog-posts/${bp.id}/`, { method: 'DELETE' }, true);
                        loadAllData();
                        notify('Post deleted');
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MEDIA LIBRARY */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#003E86]">Upload Image</h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!mediaFile) return;
                    const fd = new FormData();
                    fd.append('title', mediaTitle || mediaFile.name);
                    fd.append('file', mediaFile);
                    await apiRequest('/media/', { method: 'POST', body: fd }, true);
                    setMediaTitle('');
                    setMediaFile(null);
                    loadAllData();
                    notify('Image uploaded');
                  }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <input placeholder="Image Title" value={mediaTitle} onChange={(e) => setMediaTitle(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                  <input type="file" accept="image/*" required onChange={(e) => setMediaFile(e.target.files?.[0] || null)} className="text-sm" />
                  <button type="submit" className="px-4 py-2 rounded-xl bg-[#0087CD] text-white text-xs font-semibold cursor-pointer">
                    Upload Image
                  </button>
                </form>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {mediaAssets.map((m) => (
                  <div key={m.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                    <img src={m.url} alt={m.alt_text || m.title} className="w-full h-36 object-cover" />
                    <div className="p-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#003E86] truncate">{m.title}</span>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiRequest(`/media/${m.id}/`, { method: 'DELETE' }, true);
                          loadAllData();
                          notify('Image deleted');
                        }}
                        className="p-1 text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COMPANY & CONTACT INFO */}
          {activeTab === 'company' && company && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#003E86]">
                Company &amp; Contact Information
              </h2>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await apiRequest('/company-info/', { method: 'PATCH', body: JSON.stringify(company) }, true);
                  await refreshCompanyInfo();
                  notify('Company information updated');
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">Company Name</label>
                  <input value={company.company_name} onChange={(e) => setCompany({ ...company, company_name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">Email</label>
                  <input type="email" value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} placeholder="info@..." className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">Phone Number</label>
                  <input value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} placeholder="+251 ..." className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">WhatsApp Number</label>
                  <input value={company.whatsapp} onChange={(e) => setCompany({ ...company, whatsapp: e.target.value })} placeholder="+251 ..." className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">Office Address</label>
                  <input value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">Google Maps Embed URL</label>
                  <input value={company.google_maps_url} onChange={(e) => setCompany({ ...company, google_maps_url: e.target.value })} placeholder="https://www.google.com/maps/embed?..." className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">LinkedIn URL</label>
                  <input value={company.linkedin_url} onChange={(e) => setCompany({ ...company, linkedin_url: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#003E86] mb-1">Telegram URL</label>
                  <input value={company.telegram_url} onChange={(e) => setCompany({ ...company, telegram_url: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                </div>
                <div className="sm:col-span-2 pt-2">
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#0087CD] hover:bg-[#006CA6] text-white text-sm font-semibold cursor-pointer">
                    Save Company Information
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
