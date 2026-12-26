# Portafolio profesional · Amaro Araneda

[![CI](https://github.com/amaroaraneda/Kode/actions/workflows/ci.yml/badge.svg)](https://github.com/amaroaraneda/Kode/actions/workflows/ci.yml)

[Ver en Vercel (ES)](https://kode-khaki.vercel.app) · [English version](https://kode-khaki.vercel.app/en) · [GitHub Pages](https://amaroaraneda.github.io/Kode/) · [LinkedIn](https://www.linkedin.com/in/amaro-araneda/) · [CV Español](public/Amaro-Araneda.pdf) · [CV English](public/Amaro-Araneda-EN.pdf)

Portafolio profesional bilingüe (español e inglés) de **Amaro Araneda**, Desarrollador Full Stack Junior en Santiago de Chile. Diseñado con una estética editorial inspirada en la cordillera de los Andes, enfocado en mostrar arquitectura, decisiones técnicas y casos reales.

![Portafolio de Amaro Araneda](public/og-desarrollador.png)

## Qué incluye

- **Caso técnico de Protego S.A.:** arquitectura interactiva de 6 componentes y 4 decisiones técnicas desplegables (prevención de registros duplicados, autenticación con Microsoft Entra ID, autorización por roles y almacenamiento de fotografías) sobre un sistema empresarial web + móvil con NestJS y PostgreSQL. El código y datos internos de la empresa quedan fuera de este repositorio.
- **Proyectos seleccionados:** galerías interactivas y documentación técnica de **SOMOS FEA** (React + Supabase, 28 pruebas automatizadas), **Minerals Chile Concentrate** (sitio corporativo publicado en React + TypeScript) y **ATV Tenis** (JavaScript + PHP + MySQL).
- **Soporte bilingüe y modo nocturno:** cambio de idioma ES/EN con descarga del CV correspondiente y tema claro/oscuro persistente.
- **Doble despliegue automatizado:** el mismo código fuente se publica automáticamente desde `main` en **Vercel** y **GitHub Pages** (con soporte para ruta base `/Kode/`).

## Stack técnico

| Capa | Tecnologías |
| :--- | :--- |
| Framework | Next.js 16 (App Router, exportación estática), React 19 |
| Lenguaje y estilos | TypeScript, CSS personalizado, SVG interactivo |
| Tipografía e íconos | Geist, Instrument Serif, Simple Icons |
| CI/CD y despliegue | GitHub Actions (typecheck, lint, build y deploy), Vercel, GitHub Pages |

## Ejecución local

Requisitos: Node.js 22+ y npm.

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) (español) o [http://localhost:3000/en](http://localhost:3000/en) (inglés).

Para validar lint y compilación estática:

```bash
npm run lint
npm run build
```

## Contacto

- **Correo:** [am.aranedao@gmail.com](mailto:am.aranedao@gmail.com)
- **LinkedIn:** [linkedin.com/in/amaro-araneda](https://www.linkedin.com/in/amaro-araneda/)
- **GitHub:** [@amaroaraneda](https://github.com/amaroaraneda)

## Licencia

El código de este portafolio se publica con fines de presentación profesional. El contenido, la identidad visual y los recursos de los proyectos pertenecen a sus respectivos propietarios.
