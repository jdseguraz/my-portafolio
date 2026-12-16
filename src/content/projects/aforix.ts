import type { ProjectEntry } from '@/lib/projects/types';

const aforix: ProjectEntry = {
  slug: "aforix",
  title_en: "Aforix",
  title_es: "Aforix",
  subtitle_en: "Real-time space occupancy classification with computer vision",
  subtitle_es: "Clasificación de ocupación de espacios en tiempo real con visión artificial",
  cover_image_url: "/projects/aforix/cover.png",
  gallery_images: [
    "/projects/aforix/gallery-01.png",
    "/projects/aforix/gallery-02.png",
    "/projects/aforix/gallery-03.jpg",
  ],
  tags: ["Computer Vision", "TensorFlow.js", "Teachable Machine", "Next.js", "Real-time", "B2B"],
  live_url: null,
  repo_url: "https://github.com/jdseguraz/aforix_bootcamp_solution",
  description_en: `# Aforix

Aforix is a **computer-vision system** that classifies the real-time occupancy level of physical spaces — *empty*, *partial*, *full* — and turns that into actionable alerts and operational intelligence for staffing decisions.

## The problem

Health and financial-service companies assign personnel **manually or by intuition**, producing long waits at peak hours and idle staff in quiet windows.

## The approach

| Layer | Choice |
|---|---|
| Camera | IP cameras, frame capture every 10–30s |
| Model | Trained in **Teachable Machine**, exported to TensorFlow.js |
| Backend | Next.js + Postgres + alerting webhooks |
| Dashboard | Real-time tiles per branch and historical reports |

Designed for **healthcare** (waiting rooms), **banking** (teller queues), and **government services** (citizen-care offices). The classification ladder maps directly to recommended actions for the operator on duty.
`,
  description_es: `# Aforix

Aforix es un **sistema de visión artificial** que clasifica en tiempo real el nivel de ocupación de espacios físicos — *vacío*, *parcial*, *lleno* — y lo convierte en alertas accionables e inteligencia operativa para decisiones de personal.

## El problema

Las empresas del sector salud y financiero asignan su personal **de forma manual o por intuición**, generando largas esperas en horas pico y personal ocioso en momentos tranquilos.

## El enfoque

| Capa | Elección |
|---|---|
| Cámara | Cámaras IP, captura de frame cada 10–30s |
| Modelo | Entrenado en **Teachable Machine**, exportado a TensorFlow.js |
| Backend | Next.js + Postgres + webhooks de alertas |
| Dashboard | Tiles en tiempo real por sede y reportes históricos |

Pensado para **salud** (salas de espera), **financiero** (filas de caja) y **trámites de gobierno** (atención ciudadana). La escala de clasificación se mapea directo a acciones recomendadas para el operador de turno.
`,
};

export default aforix;
