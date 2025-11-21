from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Task

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        # la siguiente linea importa campos que se especifiquen
        # fields = ('id', 'title', 'description', 'done')
        # la siguiente linea importa todos los campos
        fields = '__all__'
        # para que el campo user no sea modificado por el cliente
        extra_kwargs = {'user': {'read_only': True}}
        
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        print(validated_data)
        user = User.objects.create_user(**validated_data)
        return user
