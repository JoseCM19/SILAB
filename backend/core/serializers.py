from rest_framework import serializers
from django.contrib.auth.models import User
from .models import *

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password']
        )
        return user

class LaboratorioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Laboratorio
        fields = ['id', 'nombre', 'usuario']  
        read_only_fields = ['usuario'] 

class TipoComponenteSerializer(serializers.ModelSerializer):
    class Meta:
        model = TipoComponente
        fields = ['id', 'nombre']

class EstacionSerializer(serializers.ModelSerializer):
    laboratorio = LaboratorioSerializer(read_only=True)
    laboratorio_id = serializers.PrimaryKeyRelatedField(
        queryset=Laboratorio.objects.all(), source='laboratorio', write_only=True
    )

    class Meta:
        model = Estacion
        fields = ['id', 'nombre', 'laboratorio', 'laboratorio_id']

class EspecificacionesSerializer(serializers.ModelSerializer):
    tipo = TipoComponenteSerializer(read_only=True)
    tipo_id = serializers.PrimaryKeyRelatedField(
        queryset=TipoComponente.objects.all(), source='tipo', write_only=True
    )

    class Meta:
        model = EspeficacionesTecnicas
        fields = ['id', 'tipo', 'tipo_id', 'marca', 'modelo', 'año_adquisicion', 'archivo']

class ComponenteSerializer(serializers.ModelSerializer):
    tipo = TipoComponenteSerializer(read_only=True)
    tipo_id = serializers.PrimaryKeyRelatedField(
        queryset=TipoComponente.objects.all(), source='tipo', write_only=True
    )

    estacion = EstacionSerializer(read_only=True)
    estacion_id = serializers.PrimaryKeyRelatedField(
        queryset=Estacion.objects.all(), source='estacion', write_only=True
    )

    especificaciones = EspecificacionesSerializer(read_only=True)
    especificaciones_id = serializers.PrimaryKeyRelatedField(
        queryset=EspeficacionesTecnicas.objects.all(), source='especificaciones', write_only=True
    )

    class Meta:
        model = Componente
        fields = [
            'id', 'tipo', 'tipo_id', 'codigo', 'estacion', 'estacion_id', 
            'especificaciones', 'especificaciones_id', 'estado'
        ]

class IncidenteSerializer(serializers.ModelSerializer):
    componente = ComponenteSerializer(read_only=True)
    componente_id = serializers.PrimaryKeyRelatedField(
        queryset=Componente.objects.all(), source='componente', write_only=True
    )

    class Meta:
        model = Incidente
        fields = [
            'id', 'fecha', 'descripcion',
            'componente', 'componente_id', 'registrado_por'
        ]
        read_only_fields = ['registrado_por'] 

