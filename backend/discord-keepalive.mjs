import { Client, Events, GatewayIntentBits } from "discord.js";

const token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
  throw new Error("Missing DISCORD_BOT_TOKEN repository secret.");
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
const durationMs = 20 * 60 * 1000;
let readyTimeout;
let stopTimer;

try {
  const ready = new Promise((resolve, reject) => {
    client.once(Events.ClientReady, resolve);
    client.once(Events.Error, reject);
    readyTimeout = setTimeout(
      () => reject(new Error("Discord connection timed out after 30 seconds.")),
      30_000,
    );
  });

  await client.login(token);
  const bot = await ready;
  clearTimeout(readyTimeout);
  console.log(`Connected as ${bot.user.tag}. Staying online for 20 minutes.`);

  await new Promise((resolve) => {
    stopTimer = setTimeout(resolve, durationMs);
  });
  console.log("The 20-minute run has ended.");
} finally {
  clearTimeout(readyTimeout);
  clearTimeout(stopTimer);
  client.destroy();
}
