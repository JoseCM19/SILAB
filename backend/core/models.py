from django.db import models
from django.contrib.auth.models import User

class Laboratorio(models.Model):
    nombre = models.CharField(max_length=100)
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)

    def __str__(self):
        return self.nombre

class Estacion(models.Model):
    laboratorio = models.ForeignKey(Laboratorio, on_delete=models.CASCADE, related_name="estaciones")
    nombre = models.CharField(max_length=100) 
    def __str__(self):
        return f"{self.nombre} ({self.laboratorio.nombre})"


class TipoComponente(models.Model):
    nombre = models.CharField(max_length=50, unique=True)  
    
    def __str__(self):
        return self.nombre

class EspeficacionesTecnicas(models.Model):
    tipo = models.ForeignKey(TipoComponente, on_delete=models.CASCADE, related_name="especificaciones")
    marca = models.CharField(max_length=50)
    modelo = models.CharField(max_length=50)
    año_adquisicion = models.PositiveIntegerField()
    archivo = models.FileField(upload_to="fichas_tecnicas/", blank=True, null=True)

    def __str__(self):
        return f"{self.tipo.nombre} - {self.marca} {self.modelo}"

class Componente(models.Model):
    ESTADO_CHOICES = [
        (0, "❌ No presente"),
        (1, "⚠️ No funcional"),
        (2, "✅ Funcional"),
    ]

    tipo = models.ForeignKey(TipoComponente, on_delete=models.CASCADE, null=True, related_name="componentes")
    codigo = models.CharField(max_length=50)
    especificaciones = models.ForeignKey(EspeficacionesTecnicas, on_delete=models.CASCADE, null=True, related_name="componentes")
    estacion = models.ForeignKey(Estacion, on_delete=models.CASCADE, null=True, related_name="componentes")
    estado = models.IntegerField(choices=ESTADO_CHOICES, default=2)

    def __str__(self):
        return f"{self.estacion.nombre} - {self.tipo} - {self.codigo}"

class Incidente(models.Model):
    componente = models.ForeignKey(Componente, on_delete=models.CASCADE, related_name='incidentes')
    fecha = models.DateField()
    descripcion = models.TextField()
    registrado_por = models.ForeignKey(User, on_delete=models.CASCADE, null=True)

    def __str__(self):
        return f"Incidente en {self.componente.tipo} de la estacion {self.componente.estacion.nombre} ({self.fecha})"

class Docente(models.Model):
    nombre = models.CharField(max_length=150)
    apellido = models.CharField(max_length=150)
    grado = models.CharField(max_length=15, default="Ing.")
    correo = models.EmailField(unique=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return f"{self.grado} {self.nombre} {self.apellido}"

class Curso(models.Model):
    codigo = models.CharField(max_length=20, unique=True)
    nombre = models.CharField(max_length=200)
    ciclo = models.IntegerField()
    docente = models.ForeignKey(Docente, on_delete=models.CASCADE, related_name="cursos")

    def __str__(self):
        return f"{self.codigo} - {self.nombre}"
    
class HorarioLaboratorio(models.Model):
    laboratorio = models.ForeignKey("Laboratorio", on_delete=models.CASCADE, related_name="horarios")
    curso = models.ForeignKey(Curso, on_delete=models.CASCADE, related_name="horarios")
    dia = models.CharField(max_length=10, choices=[
        ("Lunes", "Lunes"),
        ("Martes", "Martes"),
        ("Miércoles", "Miércoles"),
        ("Jueves", "Jueves"),
        ("Viernes", "Viernes"),
        ("Sábado", "Sábado")
    ])
    hora_inicio = models.TimeField()
    hora_fin = models.TimeField()

    def __str__(self):
        return f"{self.laboratorio.nombre} - {self.curso.nombre} ({self.dia} {self.hora_inicio}-{self.hora_fin})"
