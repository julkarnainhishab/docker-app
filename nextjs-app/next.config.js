/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    API_URL: process.env.API_URL || "http://flask-api:5000",
  },
};

module.exports = nextConfig;
