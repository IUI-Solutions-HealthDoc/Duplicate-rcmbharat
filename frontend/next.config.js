const API = process.env.CONTENT_API_URL || "http://127.0.0.1:8000";

/** @type {import('next').NextConfig} */
module.exports = {
  // The admin panel and uploaded files are served from the website's own address.
  async rewrites() {
    return [
      { source: "/api/cms/:path*", destination: `${API}/api/:path*` },
      { source: "/uploads/:path*", destination: `${API}/uploads/:path*` },
    ];
  },
};
