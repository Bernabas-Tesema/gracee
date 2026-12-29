from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from api.models import (
    BlogPost,
    CompanyInfo,
    Course,
    CourseCategory,
    Product,
    Project,
    Service,
    ServiceCategory,
    Trainer,
    UserProfile,
)

User = get_user_model()


class Command(BaseCommand):
    help = "Seed initial verified data for Grace Software Development & Skill Center PLC"

    def handle(self, *args, **options):
        # 1. Company Info (editable contact info, no invented phone/email)
        CompanyInfo.objects.get_or_create(
            pk=1,
            defaults={
                "company_name": "Grace Software Development & Skill Center PLC",
                "short_name": "GRACE",
                "slogan": "Empowering Businesses Through Technology and Skills.",
                "slogan_am": "በቴክኖሎጂ እና በክህሎት ንግዶችን እና ግለሰቦችን ማብቃት።",
                "email": "",
                "phone": "",
                "whatsapp": "",
                "address": "Addis Ababa, Ethiopia",
                "address_am": "አዲስ አበባ፣ ኢትዮጵያ",
                "working_hours": "Monday – Saturday, 8:30 AM – 5:30 PM EAT",
            },
        )

        # 2. Admin / Role Users
        users_spec = [
            ("admin", "graceadmin2026", "super_admin", "Grace Super Admin", True),
            ("content_mgr", "gracecontent2026", "content_manager", "Content Manager", False),
            ("training_mgr", "gracetraining2026", "training_manager", "Training Manager", False),
            ("staff_user", "gracestaff2026", "staff", "Grace Staff", False),
        ]
        for username, password, role, full_name, is_super in users_spec:
            user, created = User.objects.get_or_create(
                username=username,
                defaults={"is_superuser": is_super, "is_staff": True},
            )
            if created:
                user.set_password(password)
                user.save()
            UserProfile.objects.get_or_create(
                user=user, defaults={"role": role, "full_name": full_name}
            )

        # 3. Service Categories
        cat_tech, _ = ServiceCategory.objects.get_or_create(
            slug="grace-technologies",
            defaults={
                "name": "Grace Technologies",
                "name_am": "ግሬስ ቴክኖሎጂዎች",
                "description": "Software development, mobile apps, web applications, APIs, databases, AI, data mining, cloud, cybersecurity and automation.",
                "description_am": "የሶፍትዌር ልማት፣ የሞባይል መተግበሪያዎች፣ የድር መተግበሪያዎች፣ APIs፣ ዳታቤዞች፣ AI፣ ዳታ ማይኒንግ፣ ክላውድ፣ ሳይበር ደህንነት እና አውቶሜሽን።",
                "order": 1,
            },
        )
        cat_digital, _ = ServiceCategory.objects.get_or_create(
            slug="grace-digital-services",
            defaults={
                "name": "Grace Digital Services",
                "name_am": "ግሬስ ዲጂታል አገልግሎቶች",
                "description": "Digital marketing, graphic design, video editing, photography, technology products, delivery and logistics.",
                "description_am": "ዲጂታል ማርኬቲንግ፣ ግራፊክ ዲዛይን፣ ቪዲዮ ኤዲቲንግ፣ ፎቶግራፊ፣ የቴክኖሎጂ ምርቶች፣ ዴሊቨሪ እና ሎጂስቲክስ።",
                "order": 2,
            },
        )

        # 4. Services (All 8 core services)
        services_data = [
            {
                "category": cat_tech,
                "slug": "software-development",
                "title": "Software Development",
                "title_am": "የሶፍትዌር ልማት",
                "icon": "Code2",
                "short_description": "Reliable custom software, web, mobile, and enterprise systems engineered for modern Ethiopian and international organizations.",
                "short_description_am": "ለዘመናዊ የኢትዮጵያ እና ዓለም አቀፍ ድርጅቶች የተዘጋጁ አስተማማኝ ብጁ ሶፍትዌሮች፣ ድር፣ ሞባይል እና የድርጅት ሲስተሞች።",
                "detailed_description": "We architect, build, and maintain scalable software products tailored to your operational workflows, from customer-facing web portals to multi-branch enterprise systems.",
                "offerings": [
                    "Custom software development",
                    "Web application development",
                    "Mobile application development",
                    "Desktop application development",
                    "API development and integration",
                    "Database design and management",
                    "Enterprise systems",
                    "Business management systems",
                ],
                "benefits": [
                    "Maintainable architecture built for long-term growth",
                    "Tailored to local business workflows and compliance",
                    "Clean API integrations with existing tools",
                ],
                "image_url": "/images/division-software.jpg",
                "order": 1,
            },
            {
                "category": cat_tech,
                "slug": "ai-data-intelligence",
                "title": "Artificial Intelligence & Data Intelligence",
                "title_am": "አርቲፊሻል ኢንተለጀንስ እና ዳታ ኢንተለጀንስ",
                "icon": "BrainCircuit",
                "short_description": "AI-powered applications, data mining, extraction, visualization, and business intelligence for smarter decisions.",
                "short_description_am": "በAI የተደገፉ መተግበሪያዎች፣ ዳታ ማይኒንግ፣ ዳታ ማቀነባበር፣ ምስላዊ ትንተና እና ቢዝነስ ኢንተለጀንስ።",
                "detailed_description": "Transform raw organizational data into actionable intelligence through automated data pipelines, predictive machine learning models, and clear executive dashboards.",
                "offerings": [
                    "AI-powered application development",
                    "AI integration and consulting",
                    "Machine learning solutions",
                    "Data mining",
                    "Data extraction and processing",
                    "Data analysis and visualization",
                    "Business intelligence",
                    "Data-driven decision support",
                ],
                "benefits": [
                    "Uncover operational patterns through structured data mining",
                    "Automate repetitive analysis and reporting",
                    "Clear dashboards for leadership decision support",
                ],
                "image_url": "/images/division-digital.jpg",
                "order": 2,
            },
            {
                "category": cat_tech,
                "slug": "it-infrastructure-solutions",
                "title": "IT & Infrastructure Solutions",
                "title_am": "የIT እና መሰረተ ልማት መፍትሄዎች",
                "icon": "Server",
                "short_description": "IT consulting, cloud architecture, cybersecurity advisory, system deployment, and ongoing technical support.",
                "short_description_am": "የIT ምክር፣ የክላውድ መፍትሄዎች፣ የሳይበር ደህንነት ምክር፣ የሲስተም ዝርጋታ እና ቀጣይነት ያለው የቴክኒክ ድጋፍ።",
                "detailed_description": "Ensure high availability, security, and resilience across your digital infrastructure with structured deployment, network support, and cloud modernization.",
                "offerings": [
                    "IT consulting",
                    "Cloud solutions",
                    "Cybersecurity consulting",
                    "System deployment and maintenance",
                    "Network and infrastructure support",
                    "Digital transformation",
                    "Technical support",
                ],
                "benefits": [
                    "Reduced downtime and stronger security posture",
                    "Guided digital transformation for institutions",
                    "Dependable technical support and maintenance",
                ],
                "image_url": "/images/division-software.jpg",
                "order": 3,
            },
            {
                "category": cat_tech,
                "slug": "ui-ux-digital-product-design",
                "title": "UI/UX & Digital Product Design",
                "title_am": "UI/UX እና ዲጂታል ምርት ዲዛይን",
                "icon": "Layers",
                "short_description": "User-centered interface design, interactive prototyping, and digital product experiences built for clarity and adoption.",
                "short_description_am": "ለአጠቃቀም ቀላል እና ግልጽ የሆኑ የUI/UX ዲዛይኖች፣ ፕሮቶታይፖች እና ዲጂታል ምርቶች።",
                "detailed_description": "We craft intuitive user journeys, wireframes, and polished design systems before writing a single line of production code.",
                "offerings": [
                    "User interface design",
                    "User experience design",
                    "Prototyping",
                    "Product design",
                    "Website design",
                    "Mobile application design",
                ],
                "benefits": [
                    "Higher user adoption and lower training overhead",
                    "Interactive prototypes to validate ideas early",
                    "Consistent, accessible visual design systems",
                ],
                "image_url": "/images/division-digital.jpg",
                "order": 4,
            },
            {
                "category": cat_tech,
                "slug": "automation-integration",
                "title": "Automation & Integration",
                "title_am": "አውቶሜሽን እና ሲስተም ውህደት",
                "icon": "Workflow",
                "short_description": "Streamline operations with business process automation, workflow orchestration, and seamless API/system integrations.",
                "short_description_am": "የንግድ ሂደቶችን አውቶሜሽን፣ የስራ ፍሰት ማቀላጠፍ እና እንከን የለሽ API/ሲስተም ውህደት።",
                "detailed_description": "Connect disconnected tools, eliminate manual data entry, and optimize recurring business workflows across departments.",
                "offerings": [
                    "Business process automation",
                    "Workflow automation",
                    "API integrations",
                    "System integrations",
                    "Digital process optimization",
                ],
                "benefits": [
                    "Eliminate repetitive manual tasks and errors",
                    "Unified data flow across accounting, sales, and operations",
                    "Faster turnaround times across teams",
                ],
                "image_url": "/images/division-software.jpg",
                "order": 5,
            },
            {
                "category": cat_digital,
                "slug": "delivery-logistics",
                "title": "Delivery & Logistics",
                "title_am": "ዴሊቨሪ እና ሎጂስቲክስ",
                "icon": "Truck",
                "short_description": "Digital delivery platforms, order management, logistics coordination, and KOKO Delivery services and related operations.",
                "short_description_am": "ዲጂታል የዴሊቨሪ መድረኮች፣ የትዕዛዝ አስተዳደር፣ የሎጂስቲክስ ቅንጅት እና የKOKO ዴሊቨሪ አገልግሎቶች።",
                "detailed_description": "Technology-enabled delivery coordination and order management solutions supporting modern commerce and KOKO Delivery operations.",
                "offerings": [
                    "Delivery management solutions",
                    "Logistics support",
                    "Digital delivery platforms",
                    "Order management",
                    "Delivery coordination",
                    "KOKO Delivery services and related operations",
                ],
                "benefits": [
                    "Organized order tracking and dispatch coordination",
                    "Digital visibility for merchants and customers",
                    "Scalable logistics workflows",
                ],
                "image_url": "/images/hero-grace.jpg",
                "order": 6,
            },
            {
                "category": cat_digital,
                "slug": "technology-products-sales",
                "title": "Technology Products & Sales",
                "title_am": "የቴክኖሎጂ ምርቶች እና ሽያጭ",
                "icon": "MonitorSmartphone",
                "short_description": "Supply of computers, IT equipment, licensed software products, and essential technology accessories.",
                "short_description_am": "ኮምፒውተሮች፣ የIT መሳሪያዎች፣ የሶፍትዌር ምርቶች እና አስፈላጊ የቴክኖሎጂ አክሰሰሪዎች አቅርቦት።",
                "detailed_description": "Reliable procurement and supply of business-grade hardware, software licenses, and digital products for offices, schools, and professionals.",
                "offerings": [
                    "Computer and IT equipment",
                    "Software products",
                    "Technology accessories",
                    "Digital products",
                    "Technology solutions and equipment supply",
                ],
                "benefits": [
                    "Vetted hardware and software matched to your needs",
                    "Technical guidance before and after purchase",
                    "Institutional and bulk supply capability",
                ],
                "image_url": "/images/division-software.jpg",
                "order": 7,
            },
            {
                "category": cat_digital,
                "slug": "creative-digital-marketing",
                "title": "Creative & Digital Marketing Services",
                "title_am": "ክሬቲቭ እና ዲጂታል ማርኬቲንግ አገልግሎቶች",
                "icon": "Megaphone",
                "short_description": "Brand identity, graphic design, video editing, photography, video production, and strategic digital marketing.",
                "short_description_am": "የብራንድ ማንነት፣ ግራፊክ ዲዛይን፣ ቪዲዮ ኤዲቲንግ፣ ፎቶግራፊ፣ ቪዲዮ ፕሮዳክሽን እና ዲጂታል ማርኬቲንግ።",
                "detailed_description": "Build a cohesive, memorable brand presence across digital channels with professional visual production and targeted social media management.",
                "offerings": [
                    "Graphic design",
                    "Video editing",
                    "Photography",
                    "Video production",
                    "Social media management",
                    "Digital marketing",
                    "Content creation",
                    "Brand identity design",
                ],
                "benefits": [
                    "Consistent visual identity across print and digital",
                    "Engaging multimedia content tailored to your audience",
                    "Structured social media and campaign execution",
                ],
                "image_url": "/images/division-digital.jpg",
                "order": 8,
            },
        ]

        for s in services_data:
            Service.objects.update_or_create(slug=s["slug"], defaults=s)

        # 5. Featured Projects (Verified info only - no fake stats or invented clients)
        projects_data = [
            {
                "slug": "koko-delivery",
                "title": "KOKO Delivery",
                "title_am": "KOKO ዴሊቨሪ",
                "category": "Digital Platforms",
                "short_description": "A digital delivery and logistics platform supporting order management, dispatch coordination, and delivery operations.",
                "short_description_am": "የትዕዛዝ አስተዳደር፣ የዴሊቨሪ ቅንጅት እና የሎጂስቲክስ ስራዎችን የሚደግፍ ዲጂታል የዴሊቨሪ መድረክ።",
                "overview": "KOKO Delivery is a digital delivery and logistics platform designed to streamline order coordination, merchant dispatch, and delivery operations.",
                "problem": "Growing local businesses and merchants need structured digital tools to coordinate deliveries, track order statuses, and manage logistics efficiently.",
                "solution": "A dedicated digital delivery and order coordination platform connecting merchants, dispatchers, and delivery operations in one unified workflow.",
                "features": [
                    "Order management and dispatch coordination",
                    "Delivery status tracking",
                    "Merchant and logistics support workflows",
                ],
                "technologies": ["Web Platform", "Mobile Interface", "REST API", "Database Systems"],
                "outcomes": [],
                "image_url": "/images/hero-grace.jpg",
                "is_featured": True,
                "order": 1,
            },
            {
                "slug": "enterprise-business-management-suite",
                "title": "Custom Business Management Systems",
                "title_am": "ብጁ የንግድ አስተዳደር ሲስተሞች",
                "category": "Business Systems",
                "short_description": "Tailored web and desktop software applications for inventory, sales tracking, and multi-department operations.",
                "short_description_am": "ለኢንቬንቶሪ፣ ለሽያጭ ክትትል እና ለብዙ ክፍሎች ስራዎች የተዘጋጁ ብጁ የድር እና የዴስክቶፕ ሶፍትዌሮች።",
                "overview": "Custom-engineered business management systems designed around real operational requirements for Ethiopian enterprises and institutions.",
                "problem": "Organizations relying on fragmented spreadsheets face data silos, reporting delays, and manual reconciliation errors.",
                "solution": "Centralized role-based software uniting inventory, sales, reporting, and workflow approvals with reliable database architecture.",
                "features": [
                    "Role-based access control",
                    "Inventory and sales management",
                    "Automated reporting and audit trails",
                ],
                "technologies": ["React", "TypeScript", "Django REST Framework", "PostgreSQL"],
                "outcomes": [],
                "image_url": "/images/division-software.jpg",
                "is_featured": True,
                "order": 2,
            },
            {
                "slug": "ai-data-intelligence-workbench",
                "title": "AI & Data Intelligence Solutions",
                "title_am": "የAI እና ዳታ ኢንተለጀንስ መፍትሄዎች",
                "category": "AI & Data",
                "short_description": "Data extraction, mining, processing, and interactive business intelligence dashboards for data-driven decisions.",
                "short_description_am": "ለውሳኔ አሰጣጥ የሚያግዙ የዳታ ማይኒንግ፣ ዳታ ማቀነባበር እና በይነተገናኝ የቢዝነስ ኢንተለጀንስ ዳሽቦርዶች።",
                "overview": "Intelligent data processing and analytics solutions that turn unstructured and operational datasets into structured, visual insights.",
                "problem": "Teams struggle to extract meaningful insights from large, disorganized records and disconnected data sources.",
                "solution": "Automated data extraction pipelines, structured data mining workflows, and executive visualization dashboards.",
                "features": [
                    "Automated data extraction and cleaning",
                    "Interactive analytics and KPI visualization",
                    "AI-assisted workflow integration",
                ],
                "technologies": ["Python", "Data Mining", "Machine Learning", "React Visualization"],
                "outcomes": [],
                "image_url": "/images/division-digital.jpg",
                "is_featured": True,
                "order": 3,
            },
            {
                "slug": "modern-corporate-web-portals",
                "title": "Web Development & Digital Portals",
                "title_am": "የድር ልማት እና ዲጂታል ፖርታሎች",
                "category": "Web Development",
                "short_description": "Responsive, SEO-ready corporate websites, service portals, and institutional platforms.",
                "short_description_am": "ለሞባይል እና ለዴስክቶፕ ምቹ የሆኑ፣ ለፍለጋ ሞተር የተመቻቹ የድርጅት ድረ-ገጾች እና ፖርታሎች።",
                "overview": "Modern web platforms built with clean architecture, bilingual support, and content management capabilities.",
                "problem": "Institutions and businesses need credible, fast, and easily maintainable web presences that convert visitors into clients.",
                "solution": "Custom-designed web applications with structured CMS admin dashboards, responsive layouts, and SEO foundations.",
                "features": [
                    "Responsive multi-device UI/UX",
                    "Admin content management dashboard",
                    "SEO metadata and performance optimization",
                ],
                "technologies": ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
                "outcomes": [],
                "image_url": "/images/division-software.jpg",
                "is_featured": True,
                "order": 4,
            },
            {
                "slug": "cross-platform-mobile-solutions",
                "title": "Practical Mobile Applications",
                "title_am": "ተግባራዊ የሞባይል መተግበሪያዎች",
                "category": "Mobile Development",
                "short_description": "Cross-platform mobile applications engineered for smooth everyday use on Android and iOS devices.",
                "short_description_am": "በAndroid እና iOS ስልኮች ላይ በቅልጥፍና የሚሰሩ የሞባይል መተግበሪያዎች።",
                "overview": "Mobile applications designed for customer engagement, field operations, and service delivery.",
                "problem": "Mobile-first users require fast, intuitive apps that work reliably even in bandwidth-constrained environments.",
                "solution": "Clean cross-platform mobile apps backed by secure APIs and thoughtful offline-aware UX.",
                "features": [
                    "Cross-platform Android & iOS support",
                    "Secure API synchronization",
                    "Clean, accessible mobile UI",
                ],
                "technologies": ["Flutter", "REST API", "PostgreSQL"],
                "outcomes": [],
                "image_url": "/images/hero-grace.jpg",
                "is_featured": True,
                "order": 5,
            },
        ]

        for p in projects_data:
            Project.objects.update_or_create(slug=p["slug"], defaults=p)

        # 6. Course Categories & Courses (Admin-managed duration/status, no invented fees/certificates)
        course_cats = [
            {
                "slug": "programming-software-development",
                "name": "Programming & Software Development",
                "name_am": "ፕሮግራሚንግ እና ሶፍትዌር ልማት",
                "description": "Hands-on coding and software engineering tracks from fundamentals to full-stack web and mobile development.",
                "icon": "Code2",
                "order": 1,
            },
            {
                "slug": "data-artificial-intelligence",
                "name": "Data & Artificial Intelligence",
                "name_am": "ዳታ እና አርቲፊሻል ኢንተለጀንስ",
                "description": "Practical training in data analysis, data mining, visualization, and applied artificial intelligence tools.",
                "icon": "BrainCircuit",
                "order": 2,
            },
            {
                "slug": "video-editing-multimedia",
                "name": "Video Editing & Multimedia",
                "name_am": "ቪዲዮ ኤዲቲንግ እና መልቲሚዲያ",
                "description": "Creative production skills covering video editing, photography fundamentals, and digital storytelling.",
                "icon": "Video",
                "order": 3,
            },
            {
                "slug": "english-language-training",
                "name": "English Language Training",
                "name_am": "የእንግሊዝኛ ቋንቋ ስልጠና",
                "description": "Structured communication, spoken English, professional writing, and presentation skills.",
                "icon": "Languages",
                "order": 4,
            },
            {
                "slug": "digital-marketing-creative-design",
                "name": "Digital Marketing & Creative Design",
                "name_am": "ዲጂታል ማርኬቲንግ እና ክሬቲቭ ዲዛይን",
                "description": "Practical brand design, graphic design, content creation, and social media marketing.",
                "icon": "Palette",
                "order": 5,
            },
            {
                "slug": "professional-institutional-training",
                "name": "Professional & Institutional Training",
                "name_am": "የሙያ እና የድርጅት ስልጠናዎች",
                "description": "Digital literacy, office productivity, business technology, and customized organizational programs.",
                "icon": "Building2",
                "order": 6,
            },
        ]

        cat_map = {}
        for cc in course_cats:
            obj, _ = CourseCategory.objects.update_or_create(slug=cc["slug"], defaults=cc)
            cat_map[cc["slug"]] = obj

        courses_data = [
            {
                "category": cat_map["programming-software-development"],
                "slug": "full-stack-web-development",
                "title": "Web Development (HTML, CSS, JavaScript & React)",
                "title_am": "የድር ልማት (HTML, CSS, JavaScript እና React)",
                "description": "Learn modern frontend and web application development through practical, project-based coding exercises.",
                "learning_outcomes": [
                    "Build responsive layouts with HTML5 and modern CSS",
                    "Write clean JavaScript and interactive UI logic",
                    "Develop component-based web apps with React",
                    "Connect web frontends to REST APIs",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "Beginner",
                "training_format": "Hybrid (In-Person & Online)",
                "enrollment_status": "Inquiry Open",
                "order": 1,
            },
            {
                "category": cat_map["programming-software-development"],
                "slug": "python-api-software-engineering",
                "title": "Python Programming, APIs & Databases",
                "title_am": "የPython ፕሮግራሚንግ፣ APIs እና ዳታቤዝ",
                "description": "Master Python fundamentals, relational database design, and backend API development.",
                "learning_outcomes": [
                    "Write structured Python programs and problem-solving scripts",
                    "Design relational database schemas and SQL queries",
                    "Build and test RESTful APIs",
                    "Apply software engineering best practices",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "Beginner",
                "training_format": "Hybrid (In-Person & Online)",
                "enrollment_status": "Inquiry Open",
                "order": 2,
            },
            {
                "category": cat_map["programming-software-development"],
                "slug": "mobile-app-development-flutter",
                "title": "Mobile Application Development with Flutter",
                "title_am": "በFlutter የሞባይል መተግበሪያ ልማት",
                "description": "Create cross-platform mobile applications for Android and iOS using Flutter and modern API integration.",
                "learning_outcomes": [
                    "Build responsive mobile UI screens and navigation",
                    "Manage application state cleanly",
                    "Integrate mobile apps with backend APIs",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "Intermediate",
                "training_format": "In-Person",
                "enrollment_status": "Inquiry Open",
                "order": 3,
            },
            {
                "category": cat_map["data-artificial-intelligence"],
                "slug": "data-analysis-mining-visualization",
                "title": "Data Analysis, Mining & Visualization",
                "title_am": "የዳታ ትንተና፣ ማይኒንግ እና ምስላዊ አቀራረብ",
                "description": "Develop practical capabilities in data processing, data mining, and clear business visualization.",
                "learning_outcomes": [
                    "Clean, structure, and process real-world datasets",
                    "Apply data mining techniques to uncover patterns",
                    "Build clear charts and analytical summaries",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "All Levels",
                "training_format": "Hybrid (In-Person & Online)",
                "enrollment_status": "Inquiry Open",
                "order": 4,
            },
            {
                "category": cat_map["data-artificial-intelligence"],
                "slug": "practical-ai-tools-applications",
                "title": "Introduction to Artificial Intelligence & Practical AI Tools",
                "title_am": "የአርቲፊሻል ኢንተለጀንስ መግቢያ እና ተግባራዊ መሳሪያዎች",
                "description": "Understand core AI concepts and apply modern AI tools responsibly in business and technical workflows.",
                "learning_outcomes": [
                    "Understand foundational AI and machine learning concepts",
                    "Use practical AI workflows to boost productivity",
                    "Evaluate AI outputs critically and ethically",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "All Levels",
                "training_format": "Hybrid (In-Person & Online)",
                "enrollment_status": "Inquiry Open",
                "order": 5,
            },
            {
                "category": cat_map["video-editing-multimedia"],
                "slug": "professional-video-editing-production",
                "title": "Video Editing, Production & Photography Fundamentals",
                "title_am": "ቪዲዮ ኤዲቲንግ፣ ፕሮዳክሽን እና የፎቶግራፊ መሰረታዊያን",
                "description": "Learn hands-on video editing, visual storytelling, camera fundamentals, and digital content production.",
                "learning_outcomes": [
                    "Edit crisp, engaging video stories from raw footage",
                    "Apply audio balancing, pacing, and color correction",
                    "Understand framing, lighting, and photography basics",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "Beginner",
                "training_format": "In-Person",
                "enrollment_status": "Inquiry Open",
                "order": 6,
            },
            {
                "category": cat_map["english-language-training"],
                "slug": "spoken-professional-english",
                "title": "Spoken & Professional English Communication",
                "title_am": "የንግግር እና የሙያ እንግሊዝኛ ቋንቋ ስልጠና",
                "description": "Build confidence in spoken English, workplace communication, writing, and professional presentations.",
                "learning_outcomes": [
                    "Communicate clearly in spoken everyday and business settings",
                    "Write structured professional emails and documents",
                    "Deliver confident presentations",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "All Levels",
                "training_format": "In-Person",
                "enrollment_status": "Inquiry Open",
                "order": 7,
            },
            {
                "category": cat_map["digital-marketing-creative-design"],
                "slug": "digital-marketing-graphic-design",
                "title": "Digital Marketing, Branding & Graphic Design",
                "title_am": "ዲጂታል ማርኬቲንግ፣ ብራንዲንግ እና ግራፊክ ዲዛይን",
                "description": "Learn brand identity fundamentals, graphic design, social media management, and campaign execution.",
                "learning_outcomes": [
                    "Design cohesive social media and brand visuals",
                    "Plan and manage digital marketing campaigns",
                    "Create audience-focused digital content",
                ],
                "duration": "Schedule & duration confirmed upon cohort opening",
                "level": "Beginner",
                "training_format": "Hybrid (In-Person & Online)",
                "enrollment_status": "Inquiry Open",
                "order": 8,
            },
            {
                "category": cat_map["professional-institutional-training"],
                "slug": "institutional-digital-transformation-literacy",
                "title": "Digital Literacy & Organizational Technology Training",
                "title_am": "ዲጂታል እውቀት እና የድርጅቶች ቴክኖሎጂ ስልጠና",
                "description": "Practical computer fundamentals, office productivity suites, and customized digital transformation training for teams.",
                "learning_outcomes": [
                    "Master essential computer and office productivity tools",
                    "Adopt modern digital collaboration workflows",
                    "Improve organizational efficiency through technology",
                ],
                "duration": "Customized per organization or cohort",
                "level": "All Levels",
                "training_format": "Hybrid (In-Person & Online)",
                "enrollment_status": "Inquiry Open",
                "order": 9,
            },
        ]

        for c in courses_data:
            Course.objects.update_or_create(slug=c["slug"], defaults=c)

        # 7. Products (Editable catalog ready for e-commerce extension, no invented prices)
        products_data = [
            {
                "slug": "business-workstations-laptops",
                "name": "Business Laptops & Workstations",
                "name_am": "የቢዝነስ ላፕቶፖች እና ዎርክስቴሽኖች",
                "category": "Computer & IT Equipment",
                "description": "Reliable laptops and desktop workstations configured for software engineering, office productivity, and creative workloads.",
                "availability": "Inquire for Availability",
                "specs": ["Configured per business requirement", "Warranty & setup guidance"],
                "image_url": "/images/division-software.jpg",
                "order": 1,
            },
            {
                "slug": "grace-business-management-software",
                "name": "Grace Business Management Suite",
                "name_am": "ግሬስ የንግድ አስተዳደር ሶፍትዌር",
                "category": "Software Products",
                "description": "Modular software solution for inventory, sales, and operational reporting tailored to growing Ethiopian businesses.",
                "availability": "Made to Order",
                "specs": ["Web & local network deployment", "Role-based access control"],
                "image_url": "/images/division-digital.jpg",
                "order": 2,
            },
            {
                "slug": "office-networking-accessories",
                "name": "Networking & Office IT Accessories",
                "name_am": "የኔትወርክ እና የቢሮ IT አክሰሰሪዎች",
                "category": "Technology Accessories",
                "description": "Essential routers, switches, peripherals, and workplace technology accessories for reliable office connectivity.",
                "availability": "Inquire for Availability",
                "specs": ["Enterprise & SME networking gear", "Installation support available"],
                "image_url": "/images/hero-grace.jpg",
                "order": 3,
            },
        ]
        for prod in products_data:
            Product.objects.update_or_create(slug=prod["slug"], defaults=prod)

        # 8. Trainers (Generic role profiles until admin publishes specific instructor bios)
        if not Trainer.objects.exists():
            Trainer.objects.create(
                name="Software Engineering Faculty",
                role="Lead Instructors — Grace Skill Center",
                bio="Practicing software engineers and technical mentors guiding students through real-world coding projects and architecture.",
                expertise=["Web & Mobile Development", "Python & APIs", "Software Architecture"],
                order=1,
            )
            Trainer.objects.create(
                name="Data, AI & Multimedia Faculty",
                role="Applied Technology & Creative Instructors",
                bio="Specialists in data intelligence, creative production, digital marketing, and professional communication.",
                expertise=["Data Mining & AI", "Video Production", "Digital Marketing & English"],
                order=2,
            )

        # 9. Blog / Announcement
        BlogPost.objects.get_or_create(
            slug="welcome-to-grace-digital-platform",
            defaults={
                "title": "Welcome to Grace Software Development & Skill Center PLC",
                "category": "Company News",
                "summary": "Connecting software engineering, AI & data intelligence, digital services, and practical technology training under one roof.",
                "content": "Grace Software Development & Skill Center PLC brings together software engineering, digital transformation services, and career-oriented technology training to support businesses, institutions, and individuals.",
                "image_url": "/images/hero-grace.jpg",
                "is_published": True,
            },
        )

        self.stdout.write(self.style.SUCCESS("Successfully seeded Grace PLC database."))
