"""
URL configuration for django_crud_api project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from tasks.views import CreateUserView, CurrentUserView, MyTokenObtainPairView
from rest_framework_simplejwt.views import TokenRefreshView
from django.http import JsonResponse
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

def api_root(request):
    return JsonResponse({"message": "Backend funcionando correctamente"})

urlpatterns = [
    path("", api_root),  # Evita redirigir a localhost en producción
    path('admin/', admin.site.urls),

    # Rutas de autenticación
    path("api/v1/user/register/", CreateUserView.as_view(), name="register"),
    path("api/v1/token/", MyTokenObtainPairView.as_view(), name="get_token"),
    path("api/v1/token/refresh/", TokenRefreshView.as_view(), name="refresh"),

    #path('tasks/', include('tasks.urls')),
    path('api/v1/', include('tasks.urls')),
    # Endpoint para obtener información del usuario autenticado
    path('api/v1/user/me/', CurrentUserView.as_view(), name='current_user'),
    # Schema en formato JSON
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    # Interfaz Swagger
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui')

]
