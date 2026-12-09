
const express = require("express");

const app = express();
app.use(express.json());

const devices = new Map();

const API_KEY = process.env.TRACKER_KEY;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="th">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Waguri Tracker</title>
      <style>
        body {
          background:#10131c;
          color:white;
          font-family:Arial,sans-serif;
          padding:20px;
        }
        h1 { color:#58a6ff; }
        .card {
          background:#1d2433;
          padding:18px;
          border-radius:12px;
          margin:12px 0;
        }
        .online { color:#42df91; }
        .offline { color:#ff7777; }
      </style>
    </head>
    <body>
      <h1>Waguri Tracker</h1>
      <div class="card">
        <h3>ระบบติดตามอุปกรณ์</h3>
        <p>จำนวนอุปกรณ์: ${devices.size}</p>
      </div>
      ${[...devices.values()].map(d => `
        <div class="card">
          <b>${d.name}</b>
          <p class="${d.status === "online" ? "online" : "offline"}">
            ${d.status}
          </p>
          <small>${d.updatedAt}</small>
        </div>
      `).join("")}
    </body>
    </html>
  `);
});

app.post("/api/sync", (req, res) => {
  if (!API_KEY || req.headers["x-api-key"] !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id, name, status } = req.body;

  if (!id || !name ||
      !["online", "offline"].includes(status)) {
    return res.status(400).json({ error: "Invalid data" });
  }

  devices.set(String(id), {
    name: String(name).slice(0, 50),
    status,
    updatedAt: new Date().toISOString()
  });

  res.json({ success: true });
});

app.get("/api/devices", (req, res) => {
  res.json([...devices.values()]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Waguri Tracker running on port " + PORT);
});
