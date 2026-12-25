export default {
async fetch(request, env) {
if (request.method !== "POST") {
return new Response("Bot is running!");
}

const update = await request.json();
const message = update.message;

if (message?.text?.startsWith("/start")) {
  const chatId = message.chat.id;

  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: "Смотри, что есть для тебя 🌸",
      reply_markup: {
        inline_keyboard: [[
          {
            text: "ОТКРЫТЬ 🌹",
            url: "https://katyotilliv2.pages.dev/"
          }
        ]]
      }
    })
  });
}

return new Response("OK");
}
};
