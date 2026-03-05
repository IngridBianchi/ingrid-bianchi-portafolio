# Portafolio Profesional — Ingrid Bianchi

Aplicación web de portafolio desarrollada con React + Vite, enfocada en presentar perfil profesional, stack tecnológico, proyectos, trayectoria y filosofía de trabajo en una experiencia visual moderna.

## Tabla de contenidos

- [Visión general](#visión-general)
- [Características principales](#características-principales)
- [Stack tecnológico](#stack-tecnológico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Configuración y personalización](#configuración-y-personalización)
- [Internacionalización (ES/EN)](#internacionalización-esen)
- [Build y despliegue](#build-y-despliegue)
- [Troubleshooting](#troubleshooting)
- [Licencia](#licencia)

## Visión general

Este proyecto implementa un **portfolio de una sola página (SPA)** con navegación por secciones y diseño responsive.

Secciones principales:

- Hero con identidad profesional, CTA y descarga de CV por idioma.
- Stack tecnológico.
- Proyectos destacados con métricas, tags y enlaces de repo/demo.
- Timeline de educación/experiencia.
- Filosofía de trabajo.
- Footer con enlaces de contacto.

## Características principales

- **Diseño visual moderno** con animaciones suaves (`motion`) y estilo dark.
- **Navegación contextual** con sección activa detectada por `IntersectionObserver`.
- **Bilingüe (Español / Inglés)** con contexto global de idioma.
- **Descarga de CV por idioma** desde `HeroSection`.
- **Tarjetas de proyectos** con imagen, métricas, stack y enlaces externos.
- **Responsivo** para desktop y mobile.

## Stack tecnológico

### Core

- React 18
- Vite 6
- TypeScript/TSX (componentes en `.tsx`)

### UI / Animación

- Motion (`motion/react`)
- Lucide React (iconografía)
- Tailwind CSS v4 (base del sistema de estilos)
- Radix UI (colección de componentes en `src/app/components/ui`)

### Utilidades destacadas

- `clsx`, `class-variance-authority`, `tailwind-merge`
- `sonner`, `recharts`, `react-hook-form`, entre otras librerías ya instaladas

## Estructura del proyecto

```text
src/
  main.tsx
  app/
    App.tsx
    components/
      HeroSection.tsx
      TechStackSection.tsx
      ProjectsSection.tsx
      TimelineSection.tsx
      PhilosophySection.tsx
      NavBar.tsx
      FloatingSocials.tsx
      FooterSection.tsx
      LanguageContext.tsx
      ResponsiveHero.tsx
      AnimatedCanvas.tsx
      figma/
      ui/
  imports/
    fotodeperfil.png
    IngridBianchi-es.pdf
    IngridBianchi-en.pdf
    AminesAPI.jpeg
    newspulse.png
  styles/
    index.css
    tailwind.css
    theme.css
```

## Requisitos previos

- Node.js 18+ (recomendado LTS)
- npm 9+

## Instalación y ejecución

```bash
npm install
npm run dev
```

La app queda disponible en la URL local que muestra Vite (por defecto `http://localhost:5173`).

## Scripts disponibles

- `npm run dev`: inicia servidor de desarrollo.
- `npm run build`: genera build de producción en `dist/`.

> Nota: actualmente no hay scripts de `test` ni `lint` definidos en `package.json`.

## Configuración y personalización

### 1) Información principal (Hero)

Editar:

- `src/app/components/HeroSection.tsx`

Desde aquí puedes ajustar:

- Nombre y descripción profesional.
- Imagen de perfil (`src/imports/fotodeperfil.png`).
- Archivos de CV por idioma (`IngridBianchi-es.pdf`, `IngridBianchi-en.pdf`).

### 2) Proyectos

Editar:

- `src/app/components/ProjectsSection.tsx`

Cada proyecto define:

- `title`, `solution`, `metrics`, `tech`
- `image`
- `repoUrl` y `demoUrl`

### 3) Navegación y redes

Editar:

- `src/app/components/NavBar.tsx`
- `src/app/components/FloatingSocials.tsx`
- `src/app/components/FooterSection.tsx`

### 4) Estilos globales

Editar:

- `src/styles/index.css`
- `src/styles/tailwind.css`
- `src/styles/theme.css`

## Internacionalización (ES/EN)

El idioma se maneja con `LanguageContext`:

- Archivo: `src/app/components/LanguageContext.tsx`
- API principal:
  - `lang`: idioma actual (`"es" | "en"`)
  - `setLang(...)`: actualiza idioma
  - `t(es, en)`: helper de traducción inline

Ejemplo de uso:

```tsx
const { t } = useLang();
<h1>{t("Texto en español", "English text")}</h1>
```

## Build y despliegue

### Build de producción

```bash
npm run build
```

Esto genera la carpeta `dist/`, lista para hosting estático.

### Opciones de despliegue

- Vercel
- Netlify
- GitHub Pages
- Cualquier servidor estático (Nginx, Apache, S3 + CloudFront, etc.)

## Troubleshooting

- Si un asset no carga (imagen/pdf), valida el nombre exacto en `src/imports/` y su referencia con `new URL("...", import.meta.url).href`.
- Si el CV no descarga en ciertos navegadores móviles, puede abrirse en una nueva pestaña (comportamiento esperado según navegador).
- Si cambias rutas o ids de sección, revisa `App.tsx` y `NavBar.tsx` para mantener navegación y sección activa consistentes.


