import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const mailScript = fileURLToPath(new URL("./order-mail.mjs", import.meta.url));

const mail = spawn(process.execPath, [mailScript], {
  stdio: "inherit",
});

const web = spawn("npm", ["run", "dev:web"], {
  stdio: "inherit",
  shell: true,
});

function shutdown() {
  mail.kill();
  web.kill();
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

mail.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`Order mail server stopped (${code}). Order emails will not send until it is running.`);
  }
});

web.on("exit", (code) => {
  mail.kill();
  process.exit(code ?? 0);
});
