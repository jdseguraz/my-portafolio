/**
 * Tests for src/components/ProjectGallery.tsx — the edge-to-edge gallery whose tiles
 * open each project in a modal (no separate "show" page from the home).
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import React from 'react';

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

import ProjectGallery, { type GalleryProject } from '../../src/components/ProjectGallery';

const labels = { open: 'View project', close: 'Close', stack: 'Stack', tags: 'Tags', visit: 'Visit site', source: 'View source' };

const projects: GalleryProject[] = [
  {
    slug: 'loft', title: 'Loft', subtitle: 'A private kanban', coverUrl: '/projects/loft/cover.png',
    images: ['/projects/loft/1.png'], tags: ['Next.js 16', 'Supabase', 'Freelance'],
    liveUrl: 'https://loft.example.com', repoUrl: null, description: <p>Kanban for professionals.</p>,
  },
  {
    slug: 'nova', title: 'Nova', subtitle: 'Home automation', coverUrl: '/projects/nova/cover.jpg',
    images: [], tags: ['Flutter'], liveUrl: null, repoUrl: 'https://github.com/x/nova', description: <p>Prototype.</p>,
  },
];

describe('ProjectGallery', () => {
  it('shows one tile per project with its title and subtitle', () => {
    render(<ProjectGallery projects={projects} labels={labels} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('A private kanban')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the project in a modal with description, stack, tags and links', () => {
    render(<ProjectGallery projects={projects} labels={labels} />);
    fireEvent.click(screen.getByRole('button', { name: 'View project: Loft' }));
    const dialog = screen.getByRole('dialog', { name: 'Loft' });
    expect(within(dialog).getByText('Kanban for professionals.')).toBeInTheDocument();
    const stack = within(dialog).getByRole('heading', { name: 'Stack' }).parentElement!;
    expect(stack).toHaveTextContent('Next.js');
    expect(stack).toHaveTextContent('Supabase');
    expect(stack).not.toHaveTextContent('Freelance');
    expect(within(dialog).getByRole('heading', { name: 'Tags' }).parentElement!).toHaveTextContent('Freelance');
    expect(within(dialog).getByRole('link', { name: /Visit site/ })).toHaveAttribute('href', 'https://loft.example.com');
    expect(within(dialog).queryByRole('link', { name: /View source/ })).not.toBeInTheDocument();
  });

  it('switches screenshots with the thumbnails', () => {
    render(<ProjectGallery projects={projects} labels={labels} />);
    fireEvent.click(screen.getByRole('button', { name: 'View project: Loft' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByAltText('Loft — 1')).toHaveAttribute('src', '/projects/loft/cover.png');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Loft — 2' }));
    expect(within(dialog).getByAltText('Loft — 2')).toHaveAttribute('src', '/projects/loft/1.png');
  });

  it('closes with the X button and with Escape', () => {
    render(<ProjectGallery projects={projects} labels={labels} />);
    fireEvent.click(screen.getByRole('button', { name: 'View project: Nova' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'View project: Nova' }));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('never leaves tiles hidden when the entrance animation cannot run', () => {
    // jsdom has no IntersectionObserver, like very old browsers: every tile shows at once.
    render(<ProjectGallery projects={projects} labels={labels} />);
    for (const tile of screen.getAllByRole('listitem')) expect(tile).toHaveClass('in');
  });
});
