// Prints the chat id(s) that have messaged your bot, so you can set TELEGRAM_CHAT_ID.
//
//   1. Put TELEGRAM_BOT_TOKEN in .env.local
//   2. Open your bot in Telegram and send it any message (e.g. "hi")
//   3. node --env-file=.env.local scripts/telegram-chat-id.mjs

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  console.error(
    "TELEGRAM_BOT_TOKEN is not set. Run with: node --env-file=.env.local scripts/telegram-chat-id.mjs",
  );
  process.exit(1);
}

const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
const data = await res.json();
if (!data.ok) {
  console.error("Telegram said:", data.description);
  process.exit(1);
}

const chats = new Map();
for (const update of data.result) {
  const chat = (update.message ?? update.edited_message ?? update.channel_post)?.chat;
  if (chat) chats.set(chat.id, chat);
}

if (chats.size === 0) {
  console.log("No messages yet. Send your bot a message in Telegram, then run this again.");
} else {
  for (const chat of chats.values()) {
    const who = chat.username
      ? `@${chat.username}`
      : [chat.first_name, chat.last_name].filter(Boolean).join(" ") || chat.title;
    console.log(`TELEGRAM_CHAT_ID=${chat.id}   (${chat.type}: ${who})`);
  }
}
