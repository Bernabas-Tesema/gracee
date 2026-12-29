from django.contrib.auth import get_user_model
from rest_framework import serializers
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
    UserProfile,
)

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    role = serializers.SerializerMethodField()
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "username", "email", "is_superuser", "role", "full_name"]

    def get_role(self, obj):
        if obj.is_superuser:
            return "super_admin"
        profile = getattr(obj, "profile", None)
        return profile.role if profile else "staff"

    def get_full_name(self, obj):
        profile = getattr(obj, "profile", None)
        return profile.full_name if profile and profile.full_name else obj.get_full_name() or obj.username


class CompanyInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyInfo
        fields = "__all__"


class ServiceCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceCategory
        fields = "__all__"


class ServiceSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_name_am = serializers.CharField(source="category.name_am", read_only=True)

    class Meta:
        model = Service
        fields = "__all__"


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = "__all__"


class CourseCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseCategory
        fields = "__all__"


class CourseSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_name_am = serializers.CharField(source="category.name_am", read_only=True)

    class Meta:
        model = Course
        fields = "__all__"


class TrainerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Trainer
        fields = "__all__"


class StudentRegistrationSerializer(serializers.ModelSerializer):
    course_title = serializers.CharField(source="course.title", read_only=True)

    class Meta:
        model = StudentRegistration
        fields = "__all__"
        read_only_fields = ["created_at"]

    def create(self, validated_data):
        course = validated_data.get("course")
        if course and not validated_data.get("course_name_snapshot"):
            validated_data["course_name_snapshot"] = course.title
        return super().create(validated_data)


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"


class InquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Inquiry
        fields = "__all__"
        read_only_fields = ["created_at"]


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = "__all__"
        read_only_fields = ["created_at"]


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = "__all__"
        read_only_fields = ["created_at"]


class MediaAssetSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = MediaAsset
        fields = ["id", "title", "file", "url", "alt_text", "uploaded_at"]
        read_only_fields = ["uploaded_at"]

    def get_url(self, obj):
        request = self.context.get("request")
        if obj.file and request:
            return request.build_absolute_uri(obj.file.url)
        return obj.file.url if obj.file else ""
