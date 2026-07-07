# TrustPro 🛡️

Marketplace de confianza que conecta **profesionales de oficios** (maestros de obra, plomeros, electricistas, pintores…) con **clientes** en Colombia — con reputación verificada en ambos sentidos, al estilo de una red social profesional.

## Funcionalidades

- **Creación de perfiles** con onboarding por rol: *Soy profesional* o *Busco un servicio*, con verificación de identidad simulada (cédula + selfie biométrica).
- **Perfil del profesional**: Trust Score, nivel (Bronce → Diamante), portafolio de trabajos verificados (antes/después), certificaciones, métricas y reseñas.
- **Perfil del cliente**: reputación bilateral — los profesionales también califican al cliente (pago puntual, claridad, trato, acceso al sitio).
- **Reseñas por aspectos** vinculadas a proyectos verificados: Calidad, Puntualidad, Comunicación, Limpieza, Profesionalismo y Calidad-Precio.
- **Feed social** con trabajos verificados, consejos y destacados de la semana.
- **Solicitudes de trabajo**: los clientes publican lo que necesitan y los profesionales envían cotizaciones.
- **Búsqueda** por oficio, ciudad y Trust Score mínimo.
- **Chat protegido**: la IA bloquea intentos de compartir contacto directo fuera de la plataforma.
- **Verificación de llegada** anti-sustitución con selfie biométrica + GPS (demo).

## Stack

React 18 · Vite 6 · Tailwind CSS 4 · lucide-react

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera dist/index.html (un único archivo autocontenido)
```

> Nota: este es un prototipo funcional de producto. Los datos (profesionales, clientes, reseñas) son simulados y la verificación de identidad es una simulación del flujo real.
