/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fra1.digitaloceanspaces.com",
        port: "",
        pathname: "/static.cafeone.dev/**",
      },
    ],
  },
}

export default nextConfig
