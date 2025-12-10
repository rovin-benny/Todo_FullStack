from rest_framework import generics, viewsets, permissions, status
from rest_framework.response import Response
from django.core.exceptions import PermissionDenied
# FINAL FIX: Use get_user_model() for the most stable reference to the User class
from django.contrib.auth import get_user_model 

from .models import Task
from .serializers import UserSignupSerializer, TaskSerializer

# Define the User model using the robust method (resolves RuntimeError/500)
User = get_user_model() 

# --- 1. User Signup API ---
class UserSignupView(generics.CreateAPIView):
    """ 
    POST /api/users/signup
    Handles user registration.
    """
    queryset = User.objects.all()
    serializer_class = UserSignupSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        
        headers = self.get_success_headers(serializer.data)
        return Response(
            {"message": "User registered successfully. Please login."},
            status=status.HTTP_201_CREATED, 
            headers=headers
        )

# --- 2. Task APIs (Protected by JWT) ---
class TaskViewSet(viewsets.ModelViewSet):
    """ 
    Handles Add, Get All, Update, Delete tasks.
    All routes require a valid JWT token.
    """
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated] 

    def get_queryset(self):
        """ 
        GET /api/tasks: Returns tasks ONLY belonging to the authenticated user.
        """
        # Filtering is correct
        return Task.objects.filter(userId=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        """ 
        POST /api/tasks: Sets the required userId field (Fixed for 500 error).
        """
        # Saving the user object to the Foreign Key field
        serializer.save(userId=self.request.user) 
    
    def perform_update(self, serializer):
        """ 
        PATCH /api/tasks/:id: Ensures only the owner can update.
        """
        if serializer.instance.userId != self.request.user:
            raise PermissionDenied("You do not have permission to edit this task.")
        serializer.save()
        
    def perform_destroy(self, instance):
        """ 
        DELETE /api/tasks/:id: Ensures only the owner can delete.
        """
        if instance.userId != self.request.user:
            raise PermissionDenied("You do not have permission to delete this task.")
        instance.delete()