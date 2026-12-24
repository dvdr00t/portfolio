/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.credly.com',
                port: '',
                pathname: '/images/f2040db3-3904-4240-8966-e87b1510bea0/**',
            },
            {
                protocol: 'https',
                hostname: 'bestr.it',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'openbadges.bestr.it',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'media.licdn.com',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'upload.wikimedia.org',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'img.youtube.com',
                port: '',
                pathname: '/**',
            },
        ],
    },
};

export default nextConfig;
