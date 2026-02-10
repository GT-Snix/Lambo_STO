/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',               // ← This is what creates the out/ folder
    images: {
        unoptimized: true             // ← Required when using output: 'export'
    },
    trailingSlash: true,              // helps with Netlify static paths
};

export default nextConfig;