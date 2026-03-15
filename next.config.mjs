const projectRoot = new URL(".", import.meta.url).pathname.replace(/\/$/, "");

function buildCsp({ allowEval }) {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(allowEval ? ["'unsafe-eval'"] : []),
  ].join(" ");

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    "connect-src 'self' https://api.resend.com",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx"],

  turbopack: {
    root: projectRoot,
  },

  async headers() {
    const common = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];

    // Most pages can run without unsafe-eval.
    const strictCsp = buildCsp({ allowEval: false });

    // MDX rendering via next-mdx-remote may require eval; scope it to only MDX pages.
    const mdxCsp = buildCsp({ allowEval: true });

    return [
      {
        source: "/:path*",
        headers: [...common, { key: "Content-Security-Policy", value: strictCsp }],
      },
      {
        source: "/insights/:path*",
        headers: [...common, { key: "Content-Security-Policy", value: mdxCsp }],
      },
      {
        source: "/case-studies/:path*",
        headers: [...common, { key: "Content-Security-Policy", value: mdxCsp }],
      },
    ];
  },

  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/services", destination: "/services/it-consulting", permanent: false },
    ];
  },

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

