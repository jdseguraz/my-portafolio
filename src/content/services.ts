/**
 * What David offers, each with a WhatsApp quote message, and the AI development skills
 * behind it. Shown before "All projects".
 * Bilingual text lives here (not in messages/) because each entry carries its own data.
 */
/**
 * Shows the numbered service offers, their quote buttons and the "Quote" links in the
 * header and footer. Off for now: only the AI engineering block is shown. Set to true to
 * bring them back.
 */
export const serviceOffersVisible = false;

export type ServiceKey = 'web' | 'apps' | 'automation' | 'ai';

export interface Service {
  key: ServiceKey;
  /** Short kicker above the title: what the service is for. */
  tag: { es: string; en: string };
  title: { es: string; en: string };
  /** Pre-written WhatsApp message for the quote button. */
  message: { es: string; en: string };
  description: { es: string; en: string };
  items: { es: string[]; en: string[] };
}

export const services: Service[] = [
  {
    key: 'web',
    tag: { es: 'Para vender y operar', en: 'To sell and operate' },
    message: { es: 'Hola David, quiero cotizar un sitio o plataforma web.', en: "Hi David, I'd like a quote for a website or web platform." },
    title: { es: 'Sitios y plataformas web', en: 'Websites and web platforms' },
    description: {
      es: 'Desde una landing que vende hasta la plataforma que opera tu negocio.',
      en: 'From a landing page that sells to the platform that runs your business.',
    },
    items: {
      es: ['Landings y portafolios', 'Dashboards y portales', 'ERPs e intranets'],
      en: ['Landings and portfolios', 'Dashboards and portals', 'ERPs and intranets'],
    },
  },
  {
    key: 'apps',
    tag: { es: 'Para lanzar', en: 'To launch' },
    message: { es: 'Hola David, quiero cotizar una aplicación o producto digital.', en: "Hi David, I'd like a quote for an app or digital product." },
    title: { es: 'Aplicaciones y productos digitales', en: 'Apps and digital products' },
    description: {
      es: 'Productos completos, de la idea al lanzamiento: diseño, desarrollo y despliegue.',
      en: 'Complete products, from idea to launch: design, development and deployment.',
    },
    items: {
      es: ['Apps web y móviles', 'Prototipos para validar', 'Gemelos digitales y 3D'],
      en: ['Web and mobile apps', 'Prototypes to validate', 'Digital twins and 3D'],
    },
  },
  {
    key: 'automation',
    tag: { es: 'Para ahorrar tiempo', en: 'To save time' },
    message: { es: 'Hola David, quiero cotizar una automatización.', en: "Hi David, I'd like a quote for an automation." },
    title: { es: 'Automatizaciones', en: 'Automation' },
    description: {
      es: 'Tareas repetitivas, reportes e integraciones que funcionan sin ti.',
      en: 'Repetitive tasks, reports and integrations that run without you.',
    },
    items: {
      es: ['Flujos e integraciones', 'Agentes y chatbots con IA', 'Ventas por WhatsApp'],
      en: ['Workflows and integrations', 'AI agents and chatbots', 'WhatsApp sales'],
    },
  },
  {
    key: 'ai',
    tag: { es: 'Para tu equipo', en: 'For your team' },
    message: { es: 'Hola David, quiero cotizar una asesoría en IA.', en: "Hi David, I'd like a quote for AI consulting." },
    title: { es: 'Asesoría y formación en IA', en: 'AI consulting and training' },
    description: {
      es: 'Acompaño a equipos y personas a usar la IA de verdad en su trabajo diario.',
      en: 'I help teams and people really use AI in their daily work.',
    },
    items: {
      es: ['Adopción de IA en equipos', 'Desarrollo asistido por IA', 'Clases y talleres'],
      en: ['AI adoption in teams', 'AI-assisted development', 'Classes and workshops'],
    },
  },
];

/** AI development skills, each with a brand-coloured mark. */
export interface AiSkill {
  name: { es: string; en: string };
  /** Two letters for the mark tile, used when there is no official logo. */
  mark: string;
  /** Key of an official logo in TECH_ICONS. */
  icon?: string;
  color: string;
  note: { es: string; en: string };
}

export const aiSkills: AiSkill[] = [
  { name: { es: 'Claude', en: 'Claude' }, mark: 'Cl', icon: 'Claude', color: '#d97757', note: { es: 'Mi modelo principal', en: 'My main model' } },
  { name: { es: 'Claude Code', en: 'Claude Code' }, mark: 'CC', icon: 'Claude', color: '#d97757', note: { es: 'Desarrollo asistido con agentes', en: 'Agent-assisted development' } },
  { name: { es: 'Skills para Claude', en: 'Claude skills' }, mark: 'Sk', icon: 'Claude', color: '#d97757', note: { es: 'Herramientas propias para el modelo', en: 'Custom tools for the model' } },
  { name: { es: 'Anthropic API', en: 'Anthropic API' }, mark: 'An', icon: 'Anthropic', color: '#d97757', note: { es: 'IA dentro de productos', en: 'AI inside products' } },
  { name: { es: 'ChatGPT', en: 'ChatGPT' }, mark: 'GP', icon: 'ChatGPT', color: '#10a37f', note: { es: 'Modelos de OpenAI', en: 'OpenAI models' } },
  { name: { es: 'Gemini', en: 'Gemini' }, mark: 'Ge', icon: 'Gemini', color: '#8e75b2', note: { es: 'Modelos de Google', en: 'Google models' } },
  { name: { es: 'MCP', en: 'MCP' }, mark: 'MC', icon: 'MCP', color: '#8b8cff', note: { es: 'Conectar IA con sistemas', en: 'Connecting AI to systems' } },
  { name: { es: 'Agentes de IA', en: 'AI agents' }, mark: 'Ag', color: '#a78bfa', note: { es: 'Agentes con herramientas', en: 'Agents with tools' } },
  { name: { es: 'Spec-Driven Development', en: 'Spec-Driven Development' }, mark: 'SD', color: '#22d3ee', note: { es: 'Especificar antes de construir', en: 'Specify before building' } },
  { name: { es: 'TDD estricto', en: 'Strict TDD' }, mark: 'TD', color: '#22c55e', note: { es: 'Pruebas primero, también con IA', en: 'Tests first, with AI too' } },
  { name: { es: 'Generación de imágenes', en: 'Image generation' }, mark: 'Im', color: '#ec4899', note: { es: 'Visuales y retratos con IA', en: 'AI visuals and portraits' } },
  { name: { es: 'ElevenLabs', en: 'ElevenLabs' }, mark: 'El', icon: 'ElevenLabs', color: '#a1a1aa', note: { es: 'Voz e interfaces habladas', en: 'Voice and spoken interfaces' } },
];
