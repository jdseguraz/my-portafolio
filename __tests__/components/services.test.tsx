/**
 * Tests for the "What I do" section: services plus AI development skills.
 */
import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import React from 'react';
import ServicesSection from '../../src/components/ServicesSection';
import { aiSkills, services } from '../../src/content/services';

const labels = { title: 'Lo que hago', aiTitle: 'Desarrollo con IA', aiText: 'Especifico, delego y reviso.' };

describe('ServicesSection', () => {
  it('lists every service with its title and items in the page language', () => {
    render(<ServicesSection locale="es" labels={labels} />);
    for (const s of services) {
      const card = screen.getByRole('heading', { level: 3, name: s.title.es }).closest('li')!;
      for (const item of s.items.es) expect(within(card).getByText(item)).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { level: 3, name: 'Asesoría y formación en IA' })).toBeInTheDocument();
  });

  it('shows the AI skills, Claude first, translated', () => {
    render(<ServicesSection locale="en" labels={labels} />);
    const names = screen.getAllByRole('strong' as never).map((n) => n.textContent);
    expect(names[0]).toBe('Claude');
    expect(screen.getByText('AI agents')).toBeInTheDocument();
    expect(screen.queryByText('Agentes de IA')).not.toBeInTheDocument();
    expect(names).toHaveLength(aiSkills.length);
  });

  it('uses the official brand logos where a brand exists, monograms elsewhere', () => {
    render(<ServicesSection locale="en" labels={labels} />);
    const item = (name: string) => screen.getByText(name, { selector: 'strong' }).closest('li')!;
    for (const name of ['Claude', 'Claude Code', 'Claude skills', 'Anthropic API', 'ChatGPT', 'Gemini', 'MCP', 'ElevenLabs']) {
      expect(item(name).querySelector('.jd-tech-icon svg'), name).not.toBeNull();
    }
    expect(item('Claude').querySelector('path')!.getAttribute('fill')).toBe('#D97757');
    expect(item('Spec-Driven Development').querySelector('.jd-tech-mono')).not.toBeNull();
    expect(aiSkills.length % 4, 'the 4-column skills grid has no empty cell').toBe(0);
  });
});
