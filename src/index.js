export default {
async fetch(request, env) {
if (request.method !== "POST") {
return new Response("Bot is running!");
}

let update;

try {
  update = await request.json();
} catch {
  return new Response("Bad request", { status: 400 });
}

const message = update.message;

if (!message?.chat?.id || !message?.text) {
  return new Response("OK");
}

if (message.text.startsWith("/start")) {
  const response = await fetch(
    `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: message.chat.id,
        text: "смотри, что есть для тебя\n\nдля тебя 🌸",
        reply_markup: {
          inline_keyboard: [[
            {
              text: "ОТКРЫТЬ",
              url: "https://katyotilliv2.pages.dev/"
            }
          ]]
        }
      })
    }
  );

  if (!response.ok) {
    console.error(await response.text());
  }
}

return new Response("OK");
}
};
