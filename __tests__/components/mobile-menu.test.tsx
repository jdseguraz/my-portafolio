/**
 * Tests for the mobile hamburger menu: a button that opens a panel of section links.
 */
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import MobileMenu from '../../src/components/MobileMenu';

const props = {
  links: [
    { href: '/es#featured', label: 'Destacados' },
    { href: '/es#services', label: 'Lo que hago' },
    { href: '/es#work', label: 'Proyectos' },
    { href: '/es#certificates', label: 'Certificados' },
  ],
  cta: { href: '/es#services', label: 'Cotizar' },
  labels: { open: 'Abrir menú', close: 'Cerrar menú', nav: 'Secciones' },
};

describe('MobileMenu', () => {
  it('starts closed and opens a panel with every section link and the quote button', () => {
    render(<MobileMenu {...props} />);
    const toggle = screen.getByRole('button', { name: 'Abrir menú' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();

    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true');
    const links = Array.from(screen.getByRole('navigation', { name: 'Secciones' }).querySelectorAll('a'));
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Destacados', '/es#featured'],
      ['Lo que hago', '/es#services'],
      ['Proyectos', '/es#work'],
      ['Certificados', '/es#certificates'],
      ['Cotizar', '/es#services'],
    ]);
  });

  it('shows only the section links when there is no quote button', () => {
    render(<MobileMenu links={props.links} labels={props.labels} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    const nav = screen.getByRole('navigation', { name: 'Secciones' });
    expect(nav.querySelectorAll('a')).toHaveLength(props.links.length);
    expect(nav.querySelector('.jd-menu-cta')).toBeNull();
  });

  it('closes when a link is chosen, with Escape, or with the button again', () => {
    render(<MobileMenu {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    fireEvent.click(screen.getByText('Proyectos'));
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Abrir menú' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar menú' }));
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});
