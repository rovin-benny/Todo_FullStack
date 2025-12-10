# backend/tasks_api/serializers.py

from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Task

# --- 1. User Authentication Serializer (For Signup) ---
class UserSignupSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='first_name', required=True) 

    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'password']
        extra_kwargs = {
            'password': {'write_only': True},
            'email': {'required': True, 'validators': []},
        }

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['email'], 
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', '')
        )
        return user

# --- 2. Task Serializer (FIXED for 500 error) ---
class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        # FIXED: Removed 'userId' from 'fields' to ensure it's only set by the view.
        fields = ['id', 'title', 'description', 'status']