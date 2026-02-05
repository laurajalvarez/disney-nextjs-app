# Disney Wiki con Next.js

Este es un proyecto de demostración creado con Next.js que consume la API pública de Disney para mostrar una galería de personajes y sus páginas de detalle. El objetivo principal es poner en práctica conceptos clave del **App Router** de Next.js.

## Características Principales

- **Listado de Personajes:** Muestra una galería responsiva de personajes en la página principal.
- **Páginas de Detalle Dinámicas:** Cada personaje tiene su propia página con información específica, como las películas en las que aparece.
- **Diseño Moderno y Responsivo:** La interfaz se adapta a diferentes tamaños de pantalla (móvil, tablet y escritorio) usando Tailwind CSS.

---

## Tecnologías Utilizadas

### Framework: Next.js

El proyecto está construido sobre Next.js, aprovechando sus características más modernas:

- **App Router:** La estructura del proyecto se basa en el enrutador de Next.js, organizando las rutas a través de carpetas (`/app`).
- **Server Components:** Los componentes de la página (`page.tsx`) son **Componentes de Servidor** por defecto. Esto permite:
  - Obtener datos (`fetch`) directamente en el servidor de forma asíncrona (`async/await`).
  - Mejorar el rendimiento inicial (Time to First Byte) al enviar HTML ya renderizado al cliente.
  - Mantener las claves de API y la lógica de acceso a datos segura en el servidor.
- **Rutas Dinámicas:** Se utiliza el enrutamiento dinámico (`/personaje/[id]`) para generar páginas de detalle para cada personaje de manera programática, sin necesidad de crear un archivo por cada uno.
- **Layouts:** Se usa un layout raíz (`layout.tsx`) para compartir una interfaz y configuración común (como fuentes y estilos base) en toda la aplicación.

### API

- **Disney API:** Se consume la API pública y gratuita https://api.disneyapi.dev para obtener los datos de los personajes.

### Estilos y Lenguaje

- **Tailwind CSS:** Para un desarrollo rápido y consistente de la interfaz de usuario mediante un enfoque "utility-first".
- **TypeScript:** Para añadir tipado estático, mejorar la autocompletación y reducir errores en tiempo de desarrollo.

---

## Cómo Empezar

1.  **Clonar el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
4.  Abre http://localhost:3000 en tu navegador para ver el resultado.