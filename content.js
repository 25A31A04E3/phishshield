const url = location.href;
const host = location.hostname;
let score = 0;
let reasons = [];

if (location.protocol !== "https:") { score += 15; reasons.push("No HTTPS"); }
if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) { score += 30; reasons.push("IP address used"); }
if ((host.match(/-/g) || []).length >= 2) { score += 15; reasons.push("Many hyphens"); }
if (url.length > 75) { score += 10; reasons.push("Very long URL"); }
if (url.includes("@")) { score += 25; reasons.push("@ symbol in URL"); }

const words = ["login","verify","secure","bank","password","update","account"];
words.forEach(w => { if (url.toLowerCase().includes(w)) { score += 8; reasons.push("Suspicious word: " + w); } });

let text, color;
if (score >= 40) { text = "PhishShield: HIGH RISK (" + score + "/100) " + reasons.join(", "); color = "#d32f2f"; }
else if (score >= 15) { text = "PhishShield: CAUTION (" + score + "/100) " + reasons.join(", "); color = "#f57c00"; }
else { text = "PhishShield: SAFE (" + score + "/100)"; color = "#2e7d32"; }

const bar = document.createElement("div");
bar.textContent = text;
bar.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:999999;background:" + color + ";color:white;padding:12px;text-align:center;font:bold 16px Arial";
document.body.appendChild(bar);
setTimeout(() => bar.remove(), 6000);