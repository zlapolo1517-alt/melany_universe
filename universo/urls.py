from django.urls import path
from . import views

urlpatterns = [
    path("", views.inicio, name="inicio"),
    path("entrar/", views.entrar, name="login"),
    path("salir/", views.salir, name="logout"),
    path("carta/", views.carta, name="carta"),
    path("juego/", views.juego, name="juego"),
    path("recuerdos/", views.recuerdos, name="recuerdos"),
    path("sorpresa/", views.sorpresa, name="sorpresa"),
]
