import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  typescript: {
    // ignoreBuildErrors: false,
    // Trigger Restart
  },



  images: {
    formats: ['image/avif', 'image/webp'],
    // Optimization: Don't generate super large images for smaller devices
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Aggressive caching for optimized images (1 year)
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 's7g10.scene7.com',
      },
      {
        protocol: 'https',
        hostname: 'ibb.co',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; img-src 'self' https: data: blob:; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.google-analytics.com; frame-src 'self' https://www.google.com;"
          }
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/umrah/blog',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/umrah/blog/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
      // Old blog posts replaced by newer guides on the same topic
      {
        source: '/blog/private-taxi-vs-haramain-train-umrah',
        destination: '/blog/jeddah-airport-to-makkah-train-bus-or-taxi',
        permanent: true,
      },
      {
        source: '/blog/jeddah-airport-makkah-transport-guide',
        destination: '/blog/landing-at-jeddah-airport-for-umrah',
        permanent: true,
      },
      {
        source: '/blog/tips-for-umrah-with-elderly-parents',
        destination: '/blog/jeddah-airport-to-makkah-elderly-parents-wheelchair',
        permanent: true,
      },
      {
        source: '/blog/accessible-umrah-elderly-transport',
        destination: '/blog/jeddah-airport-to-makkah-elderly-parents-wheelchair',
        permanent: true,
      },
      {
        source: '/blog/best-way-to-travel-between-makkah-and-madinah-complete-transport-guide',
        destination: '/blog/makkah-to-madinah-train-bus-or-taxi',
        permanent: true,
      },
      {
        source: '/blog/makkah-to-madinah-road-trip-guide-2025',
        destination: '/blog/makkah-to-madinah-train-bus-or-taxi',
        permanent: true,
      },
      {
        source: '/blog/best-3-city-umrah-itinerary-jeddah-makkah-madinah',
        destination: '/blog/how-many-days-in-makkah-and-madinah',
        permanent: true,
      },
      {
        source: '/blog/madinah-airport-pickup-and-drop-reliable-affordable-airport-transfer-service',
        destination: '/blog/landing-at-madinah-airport-for-umrah',
        permanent: true,
      },
      {
        source: '/blog/jeddah-to-madinah-transport-service-comfortable-hassle-free-travel',
        destination: '/blog/jeddah-airport-to-madinah-train-car-bus-or-flight',
        permanent: true,
      },
      {
        source: '/blog/jeddah-to-madinah-taxi',
        destination: '/blog/jeddah-airport-to-madinah-by-road',
        permanent: true,
      },
      {
        source: '/blog/how-to-get-a-taxi-in-saudi-arabia',
        destination: '/blog/how-to-book-umrah-taxi-saudi-arabia',
        permanent: true,
      },
      {
        source: '/blog/best-taxi-apps-in-saudi-arabia',
        destination: '/blog/umrah-taxi-vs-uber-careem-airport-taxi',
        permanent: true,
      },
      // Old footer links that never had a page
      {
        source: '/services/jeddah-makkah-taxi',
        destination: '/routes/jeddah-airport-to-makkah',
        permanent: true,
      },
      {
        source: '/services/jeddah-madinah-taxi',
        destination: '/routes/jeddah-airport-to-madinah',
        permanent: true,
      },
      {
        source: '/services/makkah-jeddah-taxi',
        destination: '/routes/makkah-to-jeddah-airport',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/umrah-taxi-service-saudi-arabia',
        permanent: true,
      },
      {
        source: '/routes/madinah-airport-to-hotel',
        destination: '/services/madinah-airport-transfer',
        permanent: true,
      },
      {
        source: '/routes/jeddah-airport-to-makkah',
        destination: '/services/jeddah-airport-transfer',
        permanent: true,
      },
      {
        source: '/routes/makkah-to-madinah-taxi',
        destination: '/services/makkah-madinah-taxi',
        permanent: true,
      },
      {
        source: '/fleet/gmc-yukon-at4',
        destination: '/services/vip-transport',
        permanent: true,
      },
    ];
  },
  compress: true,
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', 'date-fns', 'recharts'],
  },
};

export default nextConfig;
