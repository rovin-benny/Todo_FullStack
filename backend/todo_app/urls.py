# backend/todo_app/urls.py

from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # 1. User Login API (POST /api/users/login)
    path('api/users/login', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # 2. Tasks and User Signup APIs (Delegated to tasks_api)
    path('api/', include('tasks_api.urls')),
]