import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import bundleAnalyzer from '@next/bundle-analyzer';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const withAnalyzer = bundleAnalyzer({ enabled: process.env.ANALYZE === 'true' });

// Project images live in public/projects/<slug>/, so next/image needs no remote hosts.
const nextConfig: NextConfig = {};

export default withAnalyzer(withNextIntl(nextConfig));
