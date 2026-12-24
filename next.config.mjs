import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin()

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/i,
      use: ['@svgr/webpack'],
    })

    return config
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
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
}

export default withNextIntl(nextConfig)
