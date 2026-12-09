
const express = require("express");

const app = express();
app.get("/ulquiorra-image", (req, res) => {
  res.redirect("https://raw.githubusercontent.com/heuxiabjjss-lang/waguri-tracker/main/ac191e60c84cd030d13680ede62cfc5e.jpg");
});
app.get("/ulquiorra-image", (req, res) => {
  res.redirect("https://raw.githubusercontent.com/heuxiabjjss-lang/waguri-tracker/main/ac191e60c84cd030d13680ede62cfc5e.jpg");
});
app.use(express.json({ limit: "10kb" }));

const devices = new Map();
const API_KEY = process.env.TRACKER_KEY;

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ulquiorra Tracker</title>
#refreshBtn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: linear-gradient(135deg, #0b6b53, #063d32);
  border: 1px solid #20e5bd;
  color: #eafffa;
  box-shadow: 0 0 12px #20e5bd30;
  transition: 0.25s;
}

#refreshBtn:hover {
  box-shadow: 0 0 22px #20e5bd80;
  transform: translateY(-2px);
}

#refreshBtn.loading .refresh-icon {
  display: inline-block;
  animation: refreshSpin 0.8s linear infinite;
}

@keyframes refreshSpin {
  to {
    transform: rotate(360deg);
  }
}
<style>
* { box-sizing: border-box; }

body {
  margin: 0;
  background: #050d0d;
  color: #eafffa;
  font-family: Arial, sans-serif;
  min-height: 100vh;
}
/* ULQUIORRA GLOW EFFECT */
body {
  background:
    radial-gradient(circle at 50% 0%, #07584b55, transparent 45%),
    linear-gradient(135deg, #020707, #071b18, #020707);
  background-attachment: fixed;
}

.hero {
  position: relative;
  overflow: hidden;
}

.hero::after {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  right: -50px;
  top: -70px;
  background: #20e5bd;
  filter: blur(100px);
  opacity: 0.18;
  pointer-events: none;
}
body::before {
  content: "";
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse at 75% 20%, #07584b55, transparent 45%),
    radial-gradient(ellipse at 15% 80%, #087b6850, transparent 40%);
  pointer-events: none;
}

.layout {
  position: relative;
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 225px;
  padding: 28px 16px;
  background: #061211dd;
  border-right: 1px solid #1b7468;
  display: flex;
  flex-direction: column;
}

.logo {
  text-align: center;
  color: #6affbf;
  font-size: 27px;
  font-weight: bold;
  letter-spacing: 4px;
  margin-bottom: 40px;
  text-shadow: 0 0 12px #20e5bd, 0 0 25px #087b68;
}

.logo span {
  display: block;
  color: #d9fff3;
  font-size: 13px;
  letter-spacing: 7px;
  margin-top: 7px;
  text-shadow: 0 0 10px #20e5bd;
}

.nav {
  padding: 14px;
  margin-bottom: 10px;
  color: #a8cfc2;
  border-radius: 10px;
  background: #ffffff08;
  border: 1px solid transparent;
  transition: 0.25s;
}

.nav:hover,
.nav.active {
  background: #0b493a;
  color: #6affbf;
  border: 1px solid #176c52;
  box-shadow: 0 0 15px #20e5bd25;
}

.side-note {
  margin-top: auto;
  padding: 16px;
  border: 1px solid #176e62;
  border-radius: 12px;
  color: #9bc9c0;
  font-size: 13px;
  line-height: 1.7;
  background: #071b18;
}

main {
  flex: 1;
  min-width: 0;
  padding: 30px;
}

.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
  margin-bottom: 25px;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #6affbf;
  background: linear-gradient(135deg, #0a382d, #061b16);
  border: 1px solid #20e5bd;
  padding: 11px 18px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 1px;
  box-shadow: 0 0 15px #20e5bd30;
  text-shadow: 0 0 8px #20e5bd;
}


.hero {
  min-height: 240px;
  padding: 35px;
  border: 1px solid #218f7d;
  border-radius: 18px;
  background:
    linear-gradient(110deg, #061514, #092b27cc, #071211);
  box-shadow: 0 0 35px #00b99b20;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-bottom: 25px;
  overflow: hidden;
}

.hero h1 {
  font-size: clamp(32px, 6vw, 62px);
  margin: 0;
  color: #6affbf;
  letter-spacing: 7px;
  text-shadow:
    0 0 10px #20e5bd,
    0 0 25px #20e5bd,
    0 0 45px #087b68;
  animation: ulquiorraGlow 3s ease-in-out infinite alternate;
}

.hero h2 {
  color: #d9fff3;
  letter-spacing: 12px;
  font-size: 17px;
  font-weight: normal;
  text-shadow: 0 0 12px #20e5bd;
}

.hero p {
  color: #b4d8d1;
}

@keyframes ulquiorraGlow {
  from {
    text-shadow: 0 0 10px #20e5bd;
  }
  to {
    text-shadow: 0 0 30px #20e5bd, 0 0 50px #087b68;
  
 }
}

.card {
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, #102b25, #071411);
  border: 1px solid #20a987;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 5px 20px #0006;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  border-color: #6affbf;
  box-shadow: 0 0 22px #20e5bd45;
}

.card small {
  color: #b4d8d1;
  letter-spacing: 1px;
}
}

.number {
  font-size: 35px;
  font-weight: bold;
  margin-top: 10px;
}

.green { color: #55efaa; }
.red { color: #ff777e; }
.teal { color: #62e9d0; }

.device-box {
  background: linear-gradient(145deg, #0b211c, #050e0c);
  border: 1px solid #20e5bd;
  border-radius: 18px;
  padding: 24px;
  box-shadow:
    0 0 12px #20e5bd30,
    0 0 28px #20e5bd18,
    0 8px 25px #0006;
  transition: 0.3s ease;
}

.device-box:hover {
  border-color: #6affbf;
  box-shadow:
    0 0 18px #20e5bd55,
    0 0 35px #20e5bd25,
    0 8px 25px #0006;
}}

.device:hover {
  border-color: #6affbf;
  box-shadow:
    0 0 12px #20e5bd60,
    0 0 25px #20e5bd35;
  transform: translateY(-4px) scale(1.01);
}
}
.device {
  background: linear-gradient(135deg, #0c2520, #071713);
  border: 1px solid #176c52;
  border-radius: 14px;
  padding: 20px;
  margin-bottom: 14px;
  transition: 0.25s;
  box-shadow:
    0 0 12px #20e5bd25,
    0 5px 20px #0005;
}
.device b {
  color: #eafffa;
  font-size: 17px;
}

.device p {
  color: #9dbdb6;
  font-size: 13px;
  font-weight: bold;
}

.device small {
  color: #83a99d;
}

.empty {
  text-align: center;
  padding: 45px 10px;
  color: #a8cfc2;
}

.empty .symbol {
  font-size: 48px;
  color: #6affbf;
  text-shadow: 0 0 15px #20e5bd;
}
.empty {
  width: 100%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 25px 12px;
  box-sizing: border-box;
}

.empty h3 {
  text-align: center;
  font-size: 18px;
  line-height: 1.5;
  max-width: 100%;
  overflow-wrap: break-word;
}
footer {
  text-align: center;
  color: #638d84;
  padding: 25px;
  font-size: 12px;
}


@media(max-width: 700px) {
  .layout { display: block; }
  .sidebar {
    width: 100%;
    padding: 15px;
    border-right: none;
    border-bottom: 1px solid #1b7468;
  }
  .logo { margin-bottom: 15px; }
  .nav { display: inline-block; padding: 9px; margin: 3px; }
  .side-note { display: none; }
  main { padding: 15px; }
  .hero { min-height: 190px; padding: 20px; }
  .hero h2 { letter-spacing: 4px; }
  .cards { grid-template-columns: 1fr; }
}
</style>

<style>
.hero-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  flex-wrap: wrap;
}

.ulquiorra {
  width: 230px;
  max-height: 260px;
  object-fit: cover;
  border-radius: 15px;
  filter: drop-shadow(0 0 18px #20e5bd);
}

@media(max-width: 600px) {
  .ulquiorra {
    width: 180px;
    max-height: 200px;
  }
}

/* ULQUIORRA DASHBOARD DESIGN */

.hero {
  background: linear-gradient(135deg, #071b18, #0b3029);
  border: 1px solid #176c52;
  border-radius: 18px;
  padding: 35px;
  margin-bottom: 25px;
  box-shadow: 0 0 25px #00d9a020;
}

.hero h1 {
  color: #6affbf;
  letter-spacing: 6px;
  text-shadow: 0 0 15px #20e5bd66;
}

.hero h2 {
  letter-spacing: 8px;
  color: #d9fff3;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 25px;
}

.card {
  background: #0a1b19;
  border: 1px solid #176c52;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 5px 20px #0005;
}

.card small {
  color: #a8cfc2;
}

.number {
  font-size: 32px;
  font-weight: bold;
  margin-top: 12px;
}

.device-box {
  background: #0a1b19;
  border: 1px solid #176c52;
  border-radius: 16px;
  padding: 22px;
}

button {
  background: linear-gradient(135deg, #0b6b53, #063d32);
  color: #eafffa;
  border: 1px solid #20e5bd;
  border-radius: 10px;
  padding: 11px 18px;
  cursor: pointer;
  font-weight: bold;
  box-shadow: 0 0 12px #20e5bd25;
  transition: 0.25s;
}

button:hover {
  background: linear-gradient(135deg, #10876a, #075342);
  box-shadow: 0 0 18px #20e5bd70;
  transform: translateY(-2px);
}

button:active {
  transform: scale(0.97);
}


@media (max-width: 600px) {
  main {
    padding: 16px;
  }

  .cards {
    grid-template-columns: 1fr;
  }

  .hero {
    padding: 22px;
  }
}

/* SIDEBAR DESIGN */
.sidebar {
  box-shadow: 5px 0 25px #0006;
}

.logo {
  color: #6affbf;
  font-size: 23px;
  font-weight: bold;
  letter-spacing: 3px;
  text-shadow: 0 0 12px #20e5bd66;
}

.logo span {
  display: block;
  font-size: 12px;
  letter-spacing: 5px;
  color: #d9fff3;
  margin-top: 5px;
}

.nav {
  padding: 13px 15px;
  margin-top: 10px;
  border-radius: 10px;
  color: #a8cfc2;
  transition: 0.2s;
}

.nav:hover,
.nav.active {
  background: #0b493a;
  color: #6affbf;
  border: 1px solid #176c52;
}

/* DEVICE SECTION */
.device-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.device-head h2 {
  color: #6affbf;
  font-size: 22px;
  letter-spacing: 1px;
  text-shadow:
    0 0 8px #20e5bd,
    0 0 18px #20e5bd80;
  transition: 0.3s ease;
}

.side-note {
  color: #83a99d;
  line-height: 1.8;
  font-size: 12px;
  margin-top: auto;
}

/* MOBILE */
@media (max-width: 600px) {
  .layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    padding: 15px;
    border-right: none;
    border-bottom: 1px solid #1b7468;
  }

  .side-note {
    display: none;
  }

  .nav {
    display: inline-block;
    margin-right: 5px;
  }
}
/* DEVICE CARD */
.device {
  background: linear-gradient(135deg, #0c2520, #071713);
  border: 1px solid #176c52;
  border-radius: 14px;
  padding: 20px;
  margin-top: 14px;
  transition: 0.25s;
}

.device:hover {
  border-color: #6affbf;
  box-shadow: 0 0 18px #20e5bd30;
  transform: translateY(-3px);
}

.device b {
  color: #eafffa;
  font-size: 17px;
}

.device p {
  font-weight: bold;
  margin: 10px 0;
}

.device small {
  color: #83a99d;
}

.empty {
  text-align: center;
  padding: 35px 15px;
  color: #a8cfc2;
}

.empty h3 {
  color: #6affbf;
}

.empty .symbol {
  font-size: 35px;
  color: #6affbf;
  text-shadow: 0 0 15px #20e5bd;
}

footer {
  text-align: center;
  padding: 25px 10px;
  color: #648b7e;
  font-size: 12px;
}
/* ULQUIORRA REFRESH BUTTON */
#refreshBtn {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: linear-gradient(135deg, #0b6b53, #063d32);
  border: 1px solid #20e5bd;
  color: #eafffa;
  box-shadow: 0 0 12px #20e5bd30;
  transition: 0.25s;
}

#refreshBtn:hover {
  box-shadow: 0 0 22px #20e5bd80;
  transform: translateY(-2px);
}

#refreshBtn.loading .refresh-icon {
  display: inline-block;
  animation: refreshSpin 0.8s linear infinite;
}

@keyframes refreshSpin {
  to {
    transform: rotate(360deg);
  }
}
</style></head>

<body>
<div class="layout">

<aside class="sidebar">
  <div class="logo">
    ULQUIORRA
    <span>TRACKER</span>
  </div>

  <div class="nav active">✦ หน้าหลัก</div>
  <div class="nav">▥ สถานะการฟาร์ม</div>
  <div class="nav">◷ ประวัติการใช้งาน</div>
  <div class="nav">? ช่วยเหลือ</div>

  <div class="side-note">
    <b>ULQUIORRA TRACKER</b><br>
    Version 2.0<br>
    <br>
    "ความว่างเปล่า..."
    <br>Ulquiorra Cifer
  </div>
</aside>

<main>

<div class="top">
  <b>ระบบติดตามอุปกรณ์</b>
  <div class="status">● ระบบออนไลน์</div>
</div>


<section class="hero">
  <div class="hero-content">
    <div>
      <h1>ULQUIORRA</h1>
      <h2>C I F E R</h2>
      <p>ULQUIORRA TRACKER</p>
      <p>ระบบติดตามสถานะอุปกรณ์ของคุณ</p>
    </div>
  </div>
</section>


<section class="cards">
  <div class="card">
    <small>อุปกรณ์ทั้งหมด</small>
    <div class="number teal" id="total">0</div>
  </div>

  <div class="card">
    <small>ออนไลน์</small>
    <div class="number green" id="online">0</div>
  </div>

  <div class="card">
    <small>ออฟไลน์</small>
    <div class="number red" id="offline">0</div>
  </div>
</section>

<section class="device-box">
  <div class="device-head">
    <h2>✦ อุปกรณ์ของฉัน</h2>
    <button id="refreshBtn" onclick="loadDevices(true)">
  <span class="refresh-icon">↻</span>
  รีเฟรชข้อมูล
</button>

  <div id="deviceList">
    <div class="empty">กำลังโหลดข้อมูล...</div>
  </div>
</section>

<footer>
  ULQUIORRA TRACKER • ULQUIORRA CIFER
</footer>

</main>
</div>

<script>
async function loadDevices(manual = false) {
  const list = document.getElementById("deviceList");
  const button = document.getElementById("refreshBtn");

  if (button && manual) {
    button.classList.add("loading");
    button.disabled = true;
  }

  try {
    const response = await fetch("/api/devices");
    if (!response.ok) throw new Error("โหลดข้อมูลไม่สำเร็จ");

    const devices = await response.json();

    const online = devices.filter(d => d.status === "online").length;
    const offline = devices.length - online;

    document.getElementById("total").textContent = devices.length;
    document.getElementById("online").textContent = online;
    document.getElementById("offline").textContent = offline;

    list.replaceChildren();

    if (devices.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty";

      const symbol = document.createElement("div");
      symbol.className = "symbol";
      symbol.textContent = "✦";

      const title = document.createElement("h3");
      title.textContent = "ยังไม่มีอุปกรณ์เชื่อมต่อ";

      const description = document.createElement("p");
      description.textContent = "รอรับข้อมูลจากอุปกรณ์ของคุณ";

      empty.append(symbol, title, description);
      list.appendChild(empty);
      return;
    }

    devices.forEach(device => {
      const item = document.createElement("div");
      item.className = "device";

      const name = document.createElement("b");
      name.textContent = device.name;

      const state = document.createElement("p");
      state.textContent =
        device.status === "online" ? "● ออนไลน์" : "● ออฟไลน์";
      state.style.color =
        device.status === "online" ? "#55efaa" : "#ff777e";

      const date = document.createElement("small");
      date.textContent = "อัปเดตล่าสุด: " + device.updatedAt;

      item.append(name, state, date);
      list.appendChild(item);
    });

  } catch (error) {
    list.textContent = "ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่";

  } finally {
    if (button && manual) {
      button.classList.remove("loading");
      button.disabled = false;
    }
  }
}

loadDevices();
</script>
</body>
</html>`);
});

app.post("/api/sync", (req, res) => {
  if (!API_KEY || req.headers["x-api-key"] !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { id, name, status } = req.body;

  if (
    !id || typeof id !== "string" ||
    !name || typeof name !== "string" ||
    !["online", "offline"].includes(status)
  ) {
    return res.status(400).json({ error: "Invalid data" });
  }

  devices.set(id.slice(0, 100), {
    id: id.slice(0, 100),
    name: name.slice(0, 50),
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
  console.log("Ulquiorra Tracker running on port " + PORT);
});
