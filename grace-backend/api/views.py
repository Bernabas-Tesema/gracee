from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    BlogPost,
    CompanyInfo,
    Course,
    CourseCategory,
    Inquiry,
    MediaAsset,
    Product,
    Project,
    Service,
    ServiceCategory,
    StudentRegistration,
    Testimonial,
    Trainer,
)
from .permissions import RoleBasedPermission
from .serializers import (
    BlogPostSerializer,
    CompanyInfoSerializer,
    CourseCategorySerializer,
    CourseSerializer,
    InquirySerializer,
    MediaAssetSerializer,
    ProductSerializer,
    ProjectSerializer,
    ServiceCategorySerializer,
    ServiceSerializer,
    StudentRegistrationSerializer,
    TestimonialSerializer,
    TrainerSerializer,
    UserSerializer,
)


class CurrentUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


class DashboardOverviewView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(
            {
                "services_count": Service.objects.count(),
                "projects_count": Project.objects.count(),
                "courses_count": Course.objects.count(),
                "products_count": Product.objects.count(),
                "registrations_count": StudentRegistration.objects.count(),
                "pending_registrations": StudentRegistration.objects.filter(
                    status="pending"
                ).count(),
                "inquiries_count": Inquiry.objects.count(),
                "new_inquiries": Inquiry.objects.filter(status="new").count(),
                "trainers_count": Trainer.objects.count(),
                "blog_posts_count": BlogPost.objects.count(),
            }
        )


class CompanyInfoView(APIView):
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]

    def get_object(self):
        obj, _ = CompanyInfo.objects.get_or_create(pk=1)
        return obj

    def get(self, request):
        return Response(CompanyInfoSerializer(self.get_object()).data)

    def patch(self, request):
        obj = self.get_object()
        serializer = CompanyInfoSerializer(obj, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def put(self, request):
        return self.patch(request)


class ServiceCategoryViewSet(viewsets.ModelViewSet):
    queryset = ServiceCategory.objects.all()
    serializer_class = ServiceCategorySerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]


class ServiceViewSet(viewsets.ModelViewSet):
    serializer_class = ServiceSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]

    def get_queryset(self):
        qs = Service.objects.select_related("category").all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_active=True)


class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]
    lookup_field = "slug"

    def get_queryset(self):
        qs = Project.objects.all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_published=True)


class CourseCategoryViewSet(viewsets.ModelViewSet):
    queryset = CourseCategory.objects.all()
    serializer_class = CourseCategorySerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "training_manager", "content_manager"]


class CourseViewSet(viewsets.ModelViewSet):
    serializer_class = CourseSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "training_manager", "content_manager"]

    def get_queryset(self):
        qs = Course.objects.select_related("category").all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_published=True)


class TrainerViewSet(viewsets.ModelViewSet):
    serializer_class = TrainerSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "training_manager", "content_manager"]

    def get_queryset(self):
        qs = Trainer.objects.all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_published=True)


class StudentRegistrationViewSet(viewsets.ModelViewSet):
    queryset = StudentRegistration.objects.select_related("course").all()
    serializer_class = StudentRegistrationSerializer
    permission_classes = [RoleBasedPermission]
    public_read = False
    public_create = True
    allowed_roles = ["super_admin", "training_manager", "staff"]

    def create(self, request, *args, **kwargs):
        if request.data.get("_website"):
            return Response({"detail": "Spam detected."}, status=status.HTTP_400_BAD_REQUEST)
        return super().create(request, *args, **kwargs)


class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]

    def get_queryset(self):
        qs = Product.objects.all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_published=True)


class InquiryViewSet(viewsets.ModelViewSet):
    queryset = Inquiry.objects.all()
    serializer_class = InquirySerializer
    permission_classes = [RoleBasedPermission]
    public_read = False
    public_create = True
    allowed_roles = ["super_admin", "content_manager", "training_manager", "staff"]

    def create(self, request, *args, **kwargs):
        if request.data.get("_website"):
            return Response({"detail": "Spam detected."}, status=status.HTTP_400_BAD_REQUEST)
        return super().create(request, *args, **kwargs)


class TestimonialViewSet(viewsets.ModelViewSet):
    serializer_class = TestimonialSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]

    def get_queryset(self):
        qs = Testimonial.objects.all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_published=True)


class BlogPostViewSet(viewsets.ModelViewSet):
    serializer_class = BlogPostSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager"]

    def get_queryset(self):
        qs = BlogPost.objects.all()
        if self.request.user.is_authenticated and self.request.query_params.get("all") == "1":
            return qs
        return qs.filter(is_published=True)


class MediaAssetViewSet(viewsets.ModelViewSet):
    queryset = MediaAsset.objects.all()
    serializer_class = MediaAssetSerializer
    permission_classes = [RoleBasedPermission]
    public_read = True
    allowed_roles = ["super_admin", "content_manager", "training_manager"]
    parser_classes = [MultiPartParser, FormParser, JSONParser]
