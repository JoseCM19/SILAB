from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()        
router.register(r'laboratorios', LaboratorioViewSet)
router.register(r'estaciones', EstacionViewSet)
router.register(r'componentes', ComponenteViewSet)
router.register(r'tipos', TipoComponenteViewSet)
router.register(r'especificaciones', EspecificacionesViewSet)
router.register(r'incidentes', IncidenteViewSet)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('', include(router.urls)),
]
