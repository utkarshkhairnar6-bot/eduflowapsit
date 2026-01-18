/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['firebasestorage.googleapis.com'],
        formats: ['image/webp', 'image/avif'],
    },
    eslint: {
        ignoreDuringBuilds: false,
    },
    // Disable static optimization for pages that use Firebase
    // This allows the app to build without Firebase credentials
    experimental: {
        missingSuspenseWithCSRBailout: false,
    },
};

module.exports = nextConfig;
