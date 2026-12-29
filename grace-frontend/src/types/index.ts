export interface CompanyInfo {
  id: number;
  company_name: string;
  short_name: string;
  slogan: string;
  slogan_am: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  address_am: string;
  google_maps_url: string;
  facebook_url: string;
  linkedin_url: string;
  telegram_url: string;
  instagram_url: string;
  youtube_url: string;
  working_hours: string;
}

export interface ServiceCategory {
  id: number;
  name: string;
  name_am: string;
  slug: string;
  description: string;
  description_am: string;
  order: number;
}

export interface Service {
  id: number;
  category: number | null;
  category_name?: string;
  category_name_am?: string;
  title: string;
  title_am: string;
  slug: string;
  icon: string;
  short_description: string;
  short_description_am: string;
  detailed_description: string;
  detailed_description_am: string;
  offerings: string[];
  offerings_am: string[];
  benefits: string[];
  image_url: string;
  is_featured: boolean;
  is_active: boolean;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  title_am: string;
  slug: string;
  category: string;
  short_description: string;
  short_description_am: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  outcomes: string[];
  image_url: string;
  live_url: string;
  is_featured: boolean;
  is_published: boolean;
  order: number;
  created_at: string;
}

export interface CourseCategory {
  id: number;
  name: string;
  name_am: string;
  slug: string;
  description: string;
  description_am: string;
  icon: string;
  order: number;
}

export interface Course {
  id: number;
  category: number;
  category_name?: string;
  category_name_am?: string;
  title: string;
  title_am: string;
  slug: string;
  description: string;
  description_am: string;
  learning_outcomes: string[];
  learning_outcomes_am: string[];
  duration: string;
  level: string;
  training_format: string;
  enrollment_status: string;
  is_published: boolean;
  order: number;
}

export interface Trainer {
  id: number;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  image_url: string;
  is_published: boolean;
  order: number;
}

export interface StudentRegistration {
  id?: number;
  full_name: string;
  phone: string;
  email: string;
  course?: number | null;
  course_title?: string;
  course_name_snapshot?: string;
  preferred_format: string;
  experience_level: string;
  message: string;
  status?: string;
  created_at?: string;
}

export interface Product {
  id: number;
  name: string;
  name_am: string;
  slug: string;
  category: string;
  description: string;
  description_am: string;
  price: string | null;
  currency: string;
  availability: string;
  image_url: string;
  specs: string[];
  is_published: boolean;
  order: number;
}

export interface Inquiry {
  id?: number;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  service_interest: string;
  message: string;
  status?: string;
  created_at?: string;
}

export interface Testimonial {
  id: number;
  author_name: string;
  author_role: string;
  organization: string;
  quote: string;
  is_published: boolean;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  image_url: string;
  is_published: boolean;
  created_at: string;
}

export interface MediaAsset {
  id: number;
  title: string;
  file: string;
  url: string;
  alt_text: string;
  uploaded_at: string;
}

export interface AdminUser {
  id: number;
  username: string;
  email: string;
  is_superuser: boolean;
  role: 'super_admin' | 'content_manager' | 'training_manager' | 'staff';
  full_name: string;
}

export interface DashboardOverview {
  services_count: number;
  projects_count: number;
  courses_count: number;
  products_count: number;
  registrations_count: number;
  pending_registrations: number;
  inquiries_count: number;
  new_inquiries: number;
  trainers_count: number;
  blog_posts_count: number;
}
