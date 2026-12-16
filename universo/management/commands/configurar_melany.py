import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

class Command(BaseCommand):
    help = "Crea o actualiza el usuario privado Melany."

    def handle(self, *args, **options):
        User = get_user_model()
        username = "Melany"
        password = os.environ.get("MELANY_PASSWORD", "060601")
        user, created = User.objects.get_or_create(username=username)
        user.set_password(password)
        user.is_staff = False
        user.is_superuser = False
        user.save()
        action = "creado" if created else "actualizado"
        self.stdout.write(self.style.SUCCESS(
            f"Acceso {action}. Usuario: {username}. Contraseña configurada correctamente."
        ))
        if password == "060601":
            self.stdout.write(self.style.WARNING(
                "Aviso: 060601 es una contraseña débil. Cámbiala antes de publicar la página."
            ))
