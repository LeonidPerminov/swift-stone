import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const TELEGRAM_TOKEN = "8931675022:AAFuZlDoBaPXQLpYB1Enrq0S7y-FOqMerRQ";
const TELEGRAM_CHAT_ID = "1307720465";
const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  phone: z.string().min(1).max(20),
  email: z.string().min(1).email().max(200),
  description: z.string().min(1).max(5000),
});

export async function POST(request: NextRequest) {
  try {
    const parsed = contactSchema.safeParse(await request.json());

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Некорректные данные", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, phone, email, description } = parsed.data;

    const message = [
      "📩 *Новая заявка с сайта*",
      "",
      `👤 *Имя:* ${name}`,
      `📞 *Телефон:* ${phone}`,
      `✉️ *Email:* ${email}`,
      `📝 *Описание:* ${description}`,
    ].join("\n");

    const tgResponse = await fetch(TELEGRAM_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }),
    });

    if (!tgResponse.ok) {
      const tgError = await tgResponse.text();
      console.error("Telegram API error:", tgError);
      return NextResponse.json(
        { error: "Ошибка отправки в Telegram" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Внутренняя ошибка сервера" },
      { status: 500 }
    );
  }
}
