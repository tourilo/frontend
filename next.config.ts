// next.config.ts
import type { NextConfig } from "next";
import withPWA from "@ducanh2912/next-pwa";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            { protocol: "https", hostname: "media.tourilo.co", pathname: "/**" },
            { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
            { protocol: "https", hostname: "mag.tourilo.co", pathname: "/**" },
            { protocol: "https", hostname: "i*.wp.com", pathname: "/**" },
        ],
    },
};

export default withPWA({
    dest: "public",
    register: true,
    disable: process.env.NODE_ENV === "development",
})(nextConfig);
