# backend/tasks_api/urls.py

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserSignupView, TaskViewSet

router = DefaultRouter()
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    # User Signup API (POST /api/users/signup)
    path('users/signup', UserSignupView.as_view(), name='user-signup'),
    
    # Task APIs (POST/GET /api/tasks, PATCH/DELETE /api/tasks/:id)
    path('', include(router.urls)),
]