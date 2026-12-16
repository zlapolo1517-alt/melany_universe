from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect
from django.contrib import messages

def entrar(request):
    if request.user.is_authenticated:
        return redirect("inicio")
    if request.method == "POST":
        nombre = request.POST.get("username", "").strip()
        contrasena = request.POST.get("password", "")
        usuario = authenticate(request, username=nombre, password=contrasena)
        if usuario is not None:
            login(request, usuario)
            return redirect("inicio")
        messages.error(request, "El nombre o la contraseña no son correctos. Inténtalo de nuevo.")
    return render(request, "login.html")

@login_required
def salir(request):
    if request.method == "POST":
        logout(request)
    return redirect("login")

@login_required
def inicio(request):
    return render(request, "inicio.html")

@login_required
def carta(request):
    return render(request, "carta.html")

@login_required
def juego(request):
    return render(request, "juego.html")

@login_required
def recuerdos(request):
    return render(request, "recuerdos.html")

@login_required
def sorpresa(request):
    return render(request, "sorpresa.html")
