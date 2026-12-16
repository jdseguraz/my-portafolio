/**
 * Tests for the certificates strip and its data (src/content/certificates.ts).
 */
import { describe, it, expect, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

import CertificatesSection from '../../src/components/CertificatesSection';
import { certificates, ISSUERS } from '../../src/content/certificates';

const labels = { title: 'Certificates', intro: 'Mostly self-taught.', hours: 'hours', open: 'View certificate', close: 'Close' };

describe('certificates data', () => {
  it('points every certificate and issuer logo at an image that exists in public/', () => {
    const pub = (p: string) => join(process.cwd(), 'public', p);
    for (const c of certificates) expect(existsSync(pub(c.image)), c.image).toBe(true);
    for (const i of Object.values(ISSUERS)) expect(existsSync(pub(i.logo)), i.logo).toBe(true);
  });

  it('has unique slugs and is ordered newest first', () => {
    expect(new Set(certificates.map((c) => c.slug)).size).toBe(certificates.length);
    const dates = certificates.map((c) => c.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});

describe('CertificatesSection', () => {
  it('shows each course with its hours and opens the diploma full size', () => {
    render(<CertificatesSection certificates={certificates} locale="en" labels={labels} />);
    expect(screen.getByText('React.js')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'View certificate: React.js' }));
    const dialog = screen.getByRole('dialog', { name: 'React.js' });
    expect(dialog.querySelector('img')).toHaveAttribute('src', '/certificates/platzi-reactjs.jpg');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('explains the certificates are a sample, without outbound links', () => {
    render(<CertificatesSection certificates={certificates} locale="en" labels={labels} />);
    expect(screen.getByText('Mostly self-taught.')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
