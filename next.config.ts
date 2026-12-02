import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "query", key: "download_stream", value: "true" }],
        destination:
          "https://cdn.millions.co/streams/bf370936-d2d0-4123-a828-7fb9f4c6a348_1795912269000.mp4",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

