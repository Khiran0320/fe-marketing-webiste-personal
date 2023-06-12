/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  trailingSlash: true,
  images: {
    domains: ["img.freepik.com", "images.ctfassets.net", "media-exp1.licdn.com", "images.squarespace-cdn.com", "pbs.twimg.com", "mma.prnewswire.com", "static.tildacdn.com", "media-exp1.licdn.com", "cdn-icons-png.flaticon.com"],
  },
};

module.exports = nextConfig;
