from rest_framework import permissions


def get_user_role(user):
    if not user or not user.is_authenticated:
        return None
    if user.is_superuser:
        return "super_admin"
    profile = getattr(user, "profile", None)
    return profile.role if profile else "staff"


class RoleBasedPermission(permissions.BasePermission):
    """
    Allows public read-only access for safe methods on public endpoints,
    or requires specific roles for admin write/manage operations.
    Views can define `allowed_roles = [...]` and `public_read = True/False`.
    """

    def has_permission(self, request, view):
        public_read = getattr(view, "public_read", True)
        public_create = getattr(view, "public_create", False)

        if public_read and request.method in permissions.SAFE_METHODS:
            return True
        if public_create and request.method == "POST":
            return True

        if not request.user or not request.user.is_authenticated:
            return False

        role = get_user_role(request.user)
        if role == "super_admin":
            return True

        allowed_roles = getattr(view, "allowed_roles", None)
        if allowed_roles is None:
            return True
        return role in allowed_roles
