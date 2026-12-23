import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Ahsas Cab',
        short_name: 'Ahsas Cab',
        description: 'Book VIP Umrah transport services in Saudi Arabia. Reliable Jeddah airport transfers and Makkah to Madinah taxi.',
        start_url: '/',
        display: 'standalone',
        background_color: '#0f172a', // Navy
        theme_color: '#D4AF37', // Gold
        // Square icons cut from the logo (public/ahsas-logo-v2.png) on a white background.
        icons: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
    };
}
