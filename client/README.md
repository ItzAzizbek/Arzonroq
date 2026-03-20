# Arzonroq Waitlist Landing

This project is a React + Vite landing page with a waitlist form.

## Telegram Logging Setup

Waitlist phone numbers are sent to a Telegram chat via Bot API on form submit.

1. Create a Telegram bot using `@BotFather` and copy the bot token.
2. Add the bot to your target group/channel (or use your personal chat).
3. Get your `chat_id` (for example via `getUpdates` after sending a message to the bot).
4. Create a `.env` file in this folder using `.env.example`.

```bash
cp .env.example .env
```

5. Fill in values:

```env
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_here
VITE_TELEGRAM_CHAT_ID=your_chat_id_here
```

## Run

```bash
npm install
npm run dev
```

## Notes

- If Telegram credentials are missing or invalid, users will see an error on submit.
- This implementation sends requests directly from the frontend, so your bot token is visible in client code. For production security, route this through a backend endpoint.
