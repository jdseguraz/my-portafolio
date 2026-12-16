/**
 * Tests for src/lib/contact/quote.ts — quote buttons open WhatsApp with the request written.
 */
import { describe, it, expect } from 'vitest';
import { whatsappUrl } from '../../src/lib/contact/quote';

describe('whatsappUrl', () => {
  it('opens a chat with the number and the text encoded', () => {
    expect(whatsappUrl('573015771864', 'Hola & chao')).toBe('https://wa.me/573015771864?text=Hola%20%26%20chao');
  });

  it('writes the quote request for the chosen card', () => {
    expect(whatsappUrl('573015771864', 'Hola David, quiero cotizar un sitio web.')).toBe(
      'https://wa.me/573015771864?text=Hola%20David%2C%20quiero%20cotizar%20un%20sitio%20web.',
    );
  });

  it('opens a chat without text when none is given', () => {
    expect(whatsappUrl('573015771864')).toBe('https://wa.me/573015771864');
  });
});
