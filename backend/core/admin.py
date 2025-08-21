from django.contrib import admin
from .models import *

admin.site.register(Laboratorio)
admin.site.register(Estacion)
admin.site.register(Componente)
admin.site.register(TipoComponente)
admin.site.register(EspeficacionesTecnicas)
admin.site.register(Incidente)

