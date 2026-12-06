import os from "node:os";
import { spawn } from "node:child_process";

const port = process.env.PORT || "3000";
const nets = os.networkInterfaces();
const lanUrls = [];

for (const name of Object.keys(nets)) {
  for (const net of nets[name] || []) {
    if (net.family === "IPv4" && !net.internal) {
      lanUrls.push(`http://${net.address}:${port}`);
    }
  }
}

console.log("\n✨ Wish Universe Dev Server");
console.log(`   Laptop : http://localhost:${port}`);
if (lanUrls.length > 0) {
  lanUrls.forEach((url, i) => {
    console.log(`   Phone ${i === 0 ? " " : i + 1}: ${url}`);
  });
} else {
  console.log("   Phone  : No active Wi-Fi/LAN IPv4 found");
}
console.log("");

const child = spawn("npx", ["next", "dev", "-H", "0.0.0.0", "-p", port], {
  stdio: "inherit",
  shell: true,
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
