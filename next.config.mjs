/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Serve original files. Cloudflare Images is not required for this site.
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: "/6pm", destination: "/6pm/index.html" },
      { source: "/6pm/privacypolicy", destination: "/6pm/privacypolicy.html" },
      { source: "/6pm/support", destination: "/6pm/support.html" },
      { source: "/6pm/terms", destination: "/6pm/terms.html" },
      { source: "/DigitalSpoons", destination: "/DigitalSpoons/index.html" },
      { source: "/agency", destination: "/agency/index.html" },
      { source: "/remra", destination: "/remra/index.html" },
      { source: "/HydrateAI", destination: "/HydrateAI/HydrateAI.html" },
      { source: "/WaterAI", destination: "/WaterAI/WaterAI.html" },
    ];
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
