from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .views import (
    BlogPostViewSet,
    CompanyInfoView,
    CourseCategoryViewSet,
    CourseViewSet,
    CurrentUserView,
    DashboardOverviewView,
    InquiryViewSet,
    MediaAssetViewSet,
    ProductViewSet,
    ProjectViewSet,
    ServiceCategoryViewSet,
    ServiceViewSet,
    StudentRegistrationViewSet,
    TestimonialViewSet,
    TrainerViewSet,
)

router = DefaultRouter()
router.register("service-categories", ServiceCategoryViewSet, basename="service-category")
router.register("services", ServiceViewSet, basename="service")
router.register("projects", ProjectViewSet, basename="project")
router.register("course-categories", CourseCategoryViewSet, basename="course-category")
router.register("courses", CourseViewSet, basename="course")
router.register("trainers", TrainerViewSet, basename="trainer")
router.register("registrations", StudentRegistrationViewSet, basename="registration")
router.register("products", ProductViewSet, basename="product")
router.register("inquiries", InquiryViewSet, basename="inquiry")
router.register("testimonials", TestimonialViewSet, basename="testimonial")
router.register("blog-posts", BlogPostViewSet, basename="blog-post")
router.register("media", MediaAssetViewSet, basename="media")

urlpatterns = [
    path("auth/login/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("auth/me/", CurrentUserView.as_view(), name="current_user"),
    path("dashboard/overview/", DashboardOverviewView.as_view(), name="dashboard_overview"),
    path("company-info/", CompanyInfoView.as_view(), name="company_info"),
    path("", include(router.urls)),
]
