/**
 * Tests for the "What I do" section: services plus AI development skills.
 */
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import React from 'react';
import ServicesSection from '../../src/components/ServicesSection';
import { aiSkills, services } from '../../src/content/services';

const labels = {
  title: 'Lo que hago', intro: '¿Tienes algo en mente?', cta: 'Quiero cotizar este servicio',
  aiTitle: 'Desarrollo con IA', aiText: 'Especifico, delego y reviso.',
};
const WHATSAPP = '573015771864';

describe('ServicesSection', () => {
  it('shows only the AI block, titled as the section, while the offers are hidden', () => {
    render(<ServicesSection locale="es" whatsapp={WHATSAPP} labels={labels} showOffers={false} />);
    const section = screen.getByRole('region', { name: 'Desarrollo con IA' });
    expect(within(section).getByRole('heading', { level: 2, name: 'Desarrollo con IA' })).toBeInTheDocument();
    expect(screen.queryByText('Lo que hago')).not.toBeInTheDocument();
    expect(screen.queryByText('¿Tienes algo en mente?')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3 })).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getAllByText((_, el) => el?.tagName === 'STRONG')).toHaveLength(aiSkills.length);
  });

  it('lists every service with its title and items in the page language', () => {
    render(<ServicesSection locale="es" whatsapp={WHATSAPP} labels={labels} showOffers />);
    for (const s of services) {
      const card = screen.getByRole('heading', { level: 3, name: s.title.es }).closest('li')!;
      for (const item of s.items.es) expect(within(card).getByText(item)).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { level: 3, name: 'Asesoría y formación en IA' })).toBeInTheDocument();
  });

  it('shows the AI skills, Claude first, translated', () => {
    render(<ServicesSection locale="en" whatsapp={WHATSAPP} labels={labels} />);
    const names = screen.getAllByRole('strong' as never).map((n) => n.textContent);
    expect(names[0]).toBe('Claude');
    expect(screen.getByText('AI agents')).toBeInTheDocument();
    expect(screen.queryByText('Agentes de IA')).not.toBeInTheDocument();
    expect(names).toHaveLength(aiSkills.length);
  });

  it('uses the official brand logos where a brand exists, monograms elsewhere', () => {
    render(<ServicesSection locale="en" whatsapp={WHATSAPP} labels={labels} />);
    const item = (name: string) => screen.getByText(name, { selector: 'strong' }).closest('li')!;
    for (const name of ['Claude', 'Claude Code', 'Claude skills', 'Anthropic API', 'ChatGPT', 'Gemini', 'MCP', 'ElevenLabs']) {
      expect(item(name).querySelector('.jd-tech-icon svg'), name).not.toBeNull();
    }
    expect(item('Claude').querySelector('path')!.getAttribute('fill')).toBe('#D97757');
    expect(item('Spec-Driven Development').querySelector('.jd-tech-mono')).not.toBeNull();
    expect(aiSkills.length % 4, 'the 4-column skills grid has no empty cell').toBe(0);
  });

  it('lets the visitor quote each service on WhatsApp with that service already written', () => {
    render(<ServicesSection locale="es" whatsapp={WHATSAPP} labels={labels} showOffers />);
    expect(screen.getByText('¿Tienes algo en mente?')).toBeInTheDocument();
    for (const s of services) {
      const card = screen.getByRole('heading', { level: 3, name: s.title.es }).closest('li')!;
      expect(within(card).getByText(s.tag.es)).toBeInTheDocument();
      const link = within(card).getByRole('link', { name: `Quiero cotizar este servicio: ${s.title.es}` });
      expect(link).toHaveAttribute('href', `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(s.message.es)}`);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveTextContent('Quiero cotizar este servicio');
    }
    const ai = services.find((s) => s.key === 'ai')!;
    expect(ai.message.es).toBe('Hola David, quiero cotizar una asesoría en IA.');
  });
});
