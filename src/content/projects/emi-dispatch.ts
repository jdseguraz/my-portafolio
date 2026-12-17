import type { ProjectEntry } from '@/lib/projects/types';

const emiDispatch: ProjectEntry = {
  slug: 'emi-dispatch',
  title_en: 'EMI Falck · Dispatch console',
  title_es: 'EMI Falck · Consola de despacho',
  subtitle_en: 'Ambulance dispatch console that recommends which unit to send, built for an EstudIA challenge',
  subtitle_es: 'Consola de despacho de ambulancias que recomienda qué móvil enviar, hecha para un reto de EstudIA',
  cover_image_url: '/projects/emi-dispatch/cover.jpg',
  gallery_images: ['/projects/emi-dispatch/gallery-01.jpg', '/projects/emi-dispatch/gallery-02.jpg', '/projects/emi-dispatch/gallery-03.jpg'],
  tags: ['React', 'JavaScript', 'Leaflet', 'OpenStreetMap', 'OSRM', 'Claude Design', 'Prototype', 'Hackathon'],
  live_url: null,
  repo_url: null,
  description_en: `## Context
My proposal for a challenge set by EMI Falck, the home medical and ambulance service, in EstudIA, a programme by the Medellín mayor's office with Universidad EAFIT. Dispatchers decide under pressure which unit goes to each call: a medicalised ambulance, a basic one or a home doctor. The brief was a tool that helps them decide faster without taking the decision away from them.

## What I built
- An interactive **dispatch console** on a live map of Medellín and the metro area: an inbox sorted by triage priority (emergency, urgent, prioritised, consultation), 8 bases and a fleet of 19 units with their status.
- A **recommendation engine** that picks the unit for each call and explains why: who arrives first by estimated travel time (with the real road route drawn on the map), which type of unit the priority needs, the time target, the cost, and a warning when a zone is left without nearby coverage. When no ambulance arrives in time, it sends a doctor to stabilise and pre-assigns an ambulance; when none is free, the call waits in a queue.
- **Reference scenarios** (simultaneous emergencies, no ambulance available, an afternoon consultation peak, a zone without coverage, reclassification on site, a cancellation with the unit on its way) that you replay event by event, with an **evaluation** that compares the system against the real dispatcher: average arrival time and how often both chose the same unit.
- A **simulated shift** in real time or sped up, with manual requests, reclassification, cancellation and an event log.
`,
  description_es: `## Contexto
Mi propuesta para un reto de EMI Falck, el servicio de medicina domiciliaria y ambulancias, dentro de EstudIA, un programa de la Alcaldía de Medellín con la Universidad EAFIT. Los despachadores deciden bajo presión qué móvil va a cada llamada: una ambulancia medicalizada, una básica o un médico domiciliario. El reto era una herramienta que los ayudara a decidir más rápido sin quitarles la decisión.

## Lo que construí
- Una **consola de despacho** interactiva sobre un mapa en vivo de Medellín y el área metropolitana: bandeja ordenada por prioridad de triaje (emergencia, urgencia, priorizado, consulta), 8 bases y una flota de 19 móviles con su estado.
- Un **motor de recomendación** que elige la móvil para cada llamada y explica por qué: quién llega primero según el tiempo estimado de viaje (con la ruta vial real dibujada en el mapa), qué tipo de móvil exige la prioridad, el tiempo objetivo, el costo y un aviso cuando una zona queda sin cobertura cercana. Si ninguna ambulancia llega a tiempo, envía un médico que estabiliza y preasigna una ambulancia; si no hay ninguna libre, la llamada queda en cola.
- **Escenarios de referencia** (emergencias simultáneas, sin ambulancia disponible, pico de consultas de la tarde, zona sin cobertura, reclasificación en sitio, cancelación con la móvil en ruta) que se reproducen evento por evento, con una **evaluación** que compara el sistema con el despachador real: tiempo promedio de llegada y cuántas veces eligieron la misma móvil.
- Un **turno simulado** en tiempo real o acelerado, con solicitudes manuales, reclasificación, cancelación y registro de eventos.
`,
};

export default emiDispatch;
