/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  turbo: {
    resolveAlias: {
      // This configuration allows Turbopack to resolve the correct workspace root
    },
  },
}

export default nextConfig
