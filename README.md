# Portafolio — Santiago Romero Alzate

Sitio de una sola página, hecho en HTML/CSS/JS puro (sin frameworks ni build step), listo para GitHub Pages.

## Estructura
```
index.html   → contenido y estructura
style.css    → estilos y diseño
script.js    → animaciones sutiles al hacer scroll
```

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub, por ejemplo `scandelillo.github.io` (si usas exactamente ese nombre, el sitio queda en la raíz de tu dominio de GitHub Pages) o cualquier otro nombre como `portafolio`.
2. Sube estos 3 archivos (`index.html`, `style.css`, `script.js`) a la raíz del repo. Puedes hacerlo desde GitHub Desktop, la web de GitHub (arrastrando los archivos) o por terminal:
   ```bash
   git init
   git add .
   git commit -m "Primer commit del portafolio"
   git branch -M main
   git remote add origin https://github.com/scandelillo/NOMBRE-DEL-REPO.git
   git push -u origin main
   ```
3. En el repo, ve a **Settings → Pages**.
4. En "Build and deployment", selecciona **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
5. Guarda. En un par de minutos tu sitio estará en:
   - `https://scandelillo.github.io/` (si el repo se llama `scandelillo.github.io`)
   - o `https://scandelillo.github.io/NOMBRE-DEL-REPO/` (si usaste otro nombre)

## Cosas fáciles de editar

- **Textos**: todo el contenido de "Sobre mí", proyectos y habilidades está directamente en `index.html`, en español y sin jerga técnica de código — solo busca el texto que quieras cambiar.
- **Colores**: están centralizados como variables al inicio de `style.css`, en el bloque `:root`. Cambia `--gold`, `--ink`, `--bg`, etc. y se actualiza todo el sitio.
- **Nuevo proyecto**: copia un bloque `<article class="project-card">...</article>` completo dentro de la sección `#proyectos` y ajusta el texto y el link.
- **Cuando el juego de fútbol esté listo**: cambia la etiqueta `project-card__tag--wip` por `project-card__tag--done`, actualiza el texto "En desarrollo" por "Terminado" y agrega el link al itch.io o GitHub del proyecto.
