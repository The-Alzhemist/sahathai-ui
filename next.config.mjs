import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stop `next dev` from writing an AGENTS.md into the project
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    rules: {
      '*.svg': { loaders: ['@svgr/webpack'], as: '*.js' },
    },
  },
  // Keep the test site out of search results. This depends on the host, so the
  // real domain is indexed without any change here. robots.txt must keep
  // allowing crawlers, or they would never see this header.
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ]
  },
  images: {
    // Next.js 16 only serves the quality values listed here
    qualities: [75, 90],
    // Next.js 16 refuses images from local addresses, which is where Strapi
    // runs in development. Never allow it on a deployed site (SSRF).
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sahathaiterminal.com',
      },
      {
        protocol: 'https',
        hostname: 'swiperjs.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com', // Your image's domain
        pathname: '/**', // Matches all paths under the domain
      },
      {
        protocol: 'https',
        hostname: 'placehold.co', // Your image's domain
        pathname: '/**', // Matches all paths under the domain
      },

      {
        protocol: 'http',
        hostname: 'localhost', // Your image's domain
        pathname: '/**', // Matches all paths under the domain
      },
      { protocol: 'https', hostname: 'storage.googleapis.com' },
    ],
  },
}

export default withNextIntl(nextConfig)
