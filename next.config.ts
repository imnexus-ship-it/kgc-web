import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local placeholder art uses SVG until real photography is supplied.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
