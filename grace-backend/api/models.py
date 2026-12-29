from django.conf import settings
from django.db import models


class UserProfile(models.Model):
    ROLE_CHOICES = [
        ("super_admin", "Super Admin"),
        ("content_manager", "Content Manager"),
        ("training_manager", "Training Manager"),
        ("staff", "Staff"),
    ]
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile"
    )
    role = models.CharField(max_length=32, choices=ROLE_CHOICES, default="staff")
    full_name = models.CharField(max_length=150, blank=True)

    def __str__(self):
        return f"{self.user.username} ({self.role})"


class CompanyInfo(models.Model):
    company_name = models.CharField(
        max_length=200, default="Grace Software Development & Skill Center PLC"
    )
    short_name = models.CharField(max_length=50, default="GRACE")
    slogan = models.CharField(
        max_length=255, default="Empowering Businesses Through Technology and Skills."
    )
    slogan_am = models.CharField(
        max_length=255, default="በቴክኖሎጂ እና በክህሎት ንግዶችን እና ግለሰቦችን ማብቃት።"
    )
    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=60, blank=True, default="")
    whatsapp = models.CharField(max_length=60, blank=True, default="")
    address = models.CharField(max_length=255, blank=True, default="Addis Ababa, Ethiopia")
    address_am = models.CharField(max_length=255, blank=True, default="አዲስ አበባ፣ ኢትዮጵያ")
    google_maps_url = models.URLField(blank=True, default="")
    facebook_url = models.URLField(blank=True, default="")
    linkedin_url = models.URLField(blank=True, default="")
    telegram_url = models.URLField(blank=True, default="")
    instagram_url = models.URLField(blank=True, default="")
    youtube_url = models.URLField(blank=True, default="")
    working_hours = models.CharField(
        max_length=120, blank=True, default="Monday – Saturday, 8:30 AM – 5:30 PM EAT"
    )
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = "Company Info"

    def __str__(self):
        return self.company_name


class ServiceCategory(models.Model):
    name = models.CharField(max_length=150)
    name_am = models.CharField(max_length=150, blank=True)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    description_am = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "Service Categories"

    def __str__(self):
        return self.name


class Service(models.Model):
    category = models.ForeignKey(
        ServiceCategory, on_delete=models.SET_NULL, null=True, blank=True, related_name="services"
    )
    title = models.CharField(max_length=180)
    title_am = models.CharField(max_length=180, blank=True)
    slug = models.SlugField(unique=True)
    icon = models.CharField(max_length=64, default="Code2")
    short_description = models.TextField()
    short_description_am = models.TextField(blank=True)
    detailed_description = models.TextField(blank=True)
    detailed_description_am = models.TextField(blank=True)
    offerings = models.JSONField(default=list, blank=True)
    offerings_am = models.JSONField(default=list, blank=True)
    benefits = models.JSONField(default=list, blank=True)
    image_url = models.CharField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Project(models.Model):
    CATEGORY_CHOICES = [
        ("Web Development", "Web Development"),
        ("Mobile Development", "Mobile Development"),
        ("AI & Data", "AI & Data"),
        ("Business Systems", "Business Systems"),
        ("Digital Platforms", "Digital Platforms"),
        ("Creative Services", "Creative Services"),
    ]
    title = models.CharField(max_length=200)
    title_am = models.CharField(max_length=200, blank=True)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=80, choices=CATEGORY_CHOICES)
    short_description = models.TextField()
    short_description_am = models.TextField(blank=True)
    overview = models.TextField(blank=True)
    problem = models.TextField(blank=True)
    solution = models.TextField(blank=True)
    features = models.JSONField(default=list, blank=True)
    technologies = models.JSONField(default=list, blank=True)
    outcomes = models.JSONField(default=list, blank=True)
    image_url = models.CharField(max_length=500, blank=True)
    live_url = models.URLField(blank=True)
    is_featured = models.BooleanField(default=True)
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["order", "-created_at"]

    def __str__(self):
        return self.title


class CourseCategory(models.Model):
    name = models.CharField(max_length=150)
    name_am = models.CharField(max_length=150, blank=True)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    description_am = models.TextField(blank=True)
    icon = models.CharField(max_length=64, default="BookOpen")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "Course Categories"

    def __str__(self):
        return self.name


class Course(models.Model):
    STATUS_CHOICES = [
        ("Open for Registration", "Open for Registration"),
        ("Upcoming Cohort", "Upcoming Cohort"),
        ("Inquiry Open", "Inquiry Open"),
        ("Closed", "Closed"),
    ]
    LEVEL_CHOICES = [
        ("Beginner", "Beginner"),
        ("Intermediate", "Intermediate"),
        ("Advanced", "Advanced"),
        ("All Levels", "All Levels"),
    ]
    FORMAT_CHOICES = [
        ("In-Person", "In-Person"),
        ("Online", "Online"),
        ("Hybrid (In-Person & Online)", "Hybrid (In-Person & Online)"),
    ]
    category = models.ForeignKey(
        CourseCategory, on_delete=models.CASCADE, related_name="courses"
    )
    title = models.CharField(max_length=200)
    title_am = models.CharField(max_length=200, blank=True)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    description_am = models.TextField(blank=True)
    learning_outcomes = models.JSONField(default=list, blank=True)
    learning_outcomes_am = models.JSONField(default=list, blank=True)
    duration = models.CharField(max_length=100, default="Configurable by Admin")
    level = models.CharField(max_length=60, choices=LEVEL_CHOICES, default="All Levels")
    training_format = models.CharField(
        max_length=80, choices=FORMAT_CHOICES, default="Hybrid (In-Person & Online)"
    )
    enrollment_status = models.CharField(
        max_length=80, choices=STATUS_CHOICES, default="Inquiry Open"
    )
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Trainer(models.Model):
    name = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    bio = models.TextField(blank=True)
    expertise = models.JSONField(default=list, blank=True)
    image_url = models.CharField(max_length=500, blank=True)
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class StudentRegistration(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending Review"),
        ("contacted", "Contacted"),
        ("enrolled", "Enrolled"),
        ("archived", "Archived"),
    ]
    full_name = models.CharField(max_length=180)
    phone = models.CharField(max_length=60)
    email = models.EmailField()
    course = models.ForeignKey(
        Course, on_delete=models.SET_NULL, null=True, blank=True, related_name="registrations"
    )
    course_name_snapshot = models.CharField(max_length=200, blank=True)
    preferred_format = models.CharField(max_length=80, default="In-Person")
    experience_level = models.CharField(max_length=80, default="Beginner")
    message = models.TextField(blank=True)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="pending")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.full_name} - {self.course_name_snapshot or 'Training'}"


class Product(models.Model):
    AVAILABILITY_CHOICES = [
        ("Available", "Available"),
        ("Made to Order", "Made to Order"),
        ("Inquire for Availability", "Inquire for Availability"),
        ("Out of Stock", "Out of Stock"),
    ]
    name = models.CharField(max_length=200)
    name_am = models.CharField(max_length=200, blank=True)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=120)
    description = models.TextField()
    description_am = models.TextField(blank=True)
    price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    currency = models.CharField(max_length=10, default="ETB")
    availability = models.CharField(
        max_length=60, choices=AVAILABILITY_CHOICES, default="Inquire for Availability"
    )
    image_url = models.CharField(max_length=500, blank=True)
    specs = models.JSONField(default=list, blank=True)
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Inquiry(models.Model):
    STATUS_CHOICES = [
        ("new", "New"),
        ("in_progress", "In Progress"),
        ("resolved", "Resolved"),
    ]
    full_name = models.CharField(max_length=180)
    email = models.EmailField()
    phone = models.CharField(max_length=60, blank=True)
    subject = models.CharField(max_length=200, blank=True)
    category = models.CharField(max_length=100, default="General Inquiries")
    service_interest = models.CharField(max_length=180, blank=True)
    message = models.TextField()
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default="new")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "Inquiries"

    def __str__(self):
        return f"{self.full_name} ({self.category})"


class Testimonial(models.Model):
    author_name = models.CharField(max_length=150)
    author_role = models.CharField(max_length=150, blank=True)
    organization = models.CharField(max_length=150, blank=True)
    quote = models.TextField()
    is_published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.author_name


class BlogPost(models.Model):
    title = models.CharField(max_length=220)
    slug = models.SlugField(unique=True)
    category = models.CharField(max_length=100, default="Announcement")
    summary = models.TextField()
    content = models.TextField()
    image_url = models.CharField(max_length=500, blank=True)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title


class MediaAsset(models.Model):
    title = models.CharField(max_length=180)
    file = models.ImageField(upload_to="uploads/")
    alt_text = models.CharField(max_length=220, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-uploaded_at"]

    def __str__(self):
        return self.title
