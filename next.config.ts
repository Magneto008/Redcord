import type { NextConfig } from "next";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "*.ufs.sh",
  },
  {
    protocol: "https",
    hostname: "utfs.io",
  },
  {
    protocol: "https",
    hostname: "img.clerk.com",
  },
  {
    protocol: "https",
    hostname: "www.gravatar.com",
  },
];

if (process.env.UPLOADTHING_APP_ID) {
  remotePatterns.push({
    protocol: "https",
    hostname: `${process.env.UPLOADTHING_APP_ID}.ufs.sh`,
  });
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns,
  },
};

export default nextConfig;
