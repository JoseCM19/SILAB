from rest_framework import viewsets, permissions
from django.contrib.auth.models import User
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from django.utils.dateparse import parse_date
from .models import *
from .serializers import *

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'user': UserSerializer(user).data,
                'refresh': str(refresh),
                'access': str(refresh.access_token)
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LaboratorioViewSet(viewsets.ModelViewSet):
    queryset = Laboratorio.objects.all()
    serializer_class = LaboratorioSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Laboratorio.objects.filter(usuario=self.request.user)

    def perform_create(self, serializer):
        serializer.save(usuario=self.request.user)

class EstacionViewSet(viewsets.ModelViewSet):
    queryset = Estacion.objects.all()
    serializer_class = EstacionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        laboratorio_id = self.request.query_params.get('laboratorio')
        queryset = self.queryset
        if laboratorio_id:
            return queryset.filter(laboratorio_id=laboratorio_id)
        
        return queryset

class TipoComponenteViewSet(viewsets.ModelViewSet):
    queryset = TipoComponente.objects.all()
    serializer_class = TipoComponenteSerializer
    permission_classes = [permissions.IsAuthenticated]

class EspecificacionesViewSet(viewsets.ModelViewSet):
    queryset = EspeficacionesTecnicas.objects.all()
    serializer_class = EspecificacionesSerializer
    permission_classes = [IsAuthenticated]

class ComponenteViewSet(viewsets.ModelViewSet):
    queryset = Componente.objects.all()
    serializer_class = ComponenteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        estacion_id = self.request.query_params.get('estacion')
        queryset = self.queryset
        if estacion_id:
            return queryset.filter(estacion_id=estacion_id)
        
        return queryset

class IncidenteViewSet(viewsets.ModelViewSet):
    queryset = Incidente.objects.all()
    serializer_class = IncidenteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = Incidente.objects.filter(registrado_por=self.request.user)

        fecha_inicio = self.request.query_params.get("fecha_inicio")
        fecha_fin = self.request.query_params.get("fecha_fin")

        if fecha_inicio:
            fecha_inicio = parse_date(fecha_inicio)
            if fecha_inicio:
                queryset = queryset.filter(fecha__gte=fecha_inicio)

        if fecha_fin:
            fecha_fin = parse_date(fecha_fin)
            if fecha_fin:
                queryset = queryset.filter(fecha__lte=fecha_fin)

        laboratorio_id = self.request.query_params.get("laboratorio")
        if laboratorio_id:
            queryset = queryset.filter(componente__estacion__laboratorio_id=laboratorio_id)

        estacion_id = self.request.query_params.get("estacion")
        if estacion_id:
            queryset = queryset.filter(componente__estacion_id=estacion_id)

        return queryset
        
    def perform_create(self, serializer):
        serializer.save(registrado_por=self.request.user)
