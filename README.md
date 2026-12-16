# Melany's Universe 💗🐈👽

Proyecto romántico en pixel art creado con Django, HTML, CSS y JavaScript.

## Requisitos
- Python 3.10 o superior
- Visual Studio Code
- Internet solo para instalar Django (la web funciona localmente después)

## 1. Abrir el proyecto
Descomprime la carpeta y ábrela desde Visual Studio Code:
`Archivo > Abrir carpeta > melany_universe`

## 2. Crear entorno virtual
En la terminal de VS Code, dentro de la carpeta del proyecto:

### Windows
```powershell
py -m venv .venv
.venv\Scripts\activate
```

Si PowerShell bloquea la activación, puedes usar:
```powershell
.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## 3. Instalar Django
```powershell
python -m pip install -r requirements.txt
```

## 4. Crear la base de datos
```powershell
python manage.py migrate
```

## 5. Crear el acceso de Melany
```powershell
python manage.py configurar_melany
```

El comando crea el usuario `Melany` si no existe. La contraseña inicial es `060601`.
**IMPORTANTE:** es una contraseña sencilla y no debe mantenerse al publicar el sitio. Cámbiala por una contraseña larga y única. No compartas este proyecto con la contraseña dentro de archivos públicos.

También puedes definir una contraseña distinta antes de ejecutar el comando:
```powershell
$env:MELANY_PASSWORD="EscribeUnaContraseñaLargaYUnica"
python manage.py configurar_melany
```

## 6. Ejecutar la página
```powershell
python manage.py runserver
```
Abre: http://127.0.0.1:8000/

Para detener el servidor: `Ctrl + C`.

## Estructura
- `config/`: configuración Django
- `universo/`: vistas, URLs y comando para crear el acceso
- `templates/`: pantallas HTML
- `static/css/`: estilos pixel art
- `static/js/`: interacciones y minijuego

## Personalización
- Carta: `templates/carta.html`
- Recuerdos: `templates/recuerdos.html`
- Sorpresa: `templates/sorpresa.html`
- Juego: `static/js/juego.js`
- Colores y diseño: `static/css/estilo.css`

## Nota sobre publicación
El servidor de desarrollo de Django es solo para pruebas locales. Para compartir la web por Internet, hay que desplegar Django en un servicio de hosting, configurar HTTPS, `DEBUG=False`, `ALLOWED_HOSTS`, una clave secreta privada y una contraseña segura. No publiques `db.sqlite3`, `.env` ni la clave secreta.
