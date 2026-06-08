// pages/api/proxy/[...path].js
// Proxy API calls from browser -> Next.js server -> Flask (avoids CORS issues)
export default async function handler(req, res) {
  const { path } = req.query;
  const apiUrl = process.env.API_URL || "http://flask-api:5000";
  const url = `${apiUrl}/api/${path.join("/")}`;

  const fetchOptions = {
    method: req.method,
    headers: { "Content-Type": "application/json" },
  };

  if (req.method !== "GET") {
    fetchOptions.body = JSON.stringify(req.body);
  }

  const upstream = await fetch(url, fetchOptions);
  const data = await upstream.json();
  res.status(upstream.status).json(data);
}
