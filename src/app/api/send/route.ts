import { NextRequest, NextResponse } from 'next/server';


const TOKEN = '7151237138:AAG7E8udqHLbs1nSrumqCPk4aR-_9FbcNM8';
const CHAT_ID = '-4937372395';

const POST = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const { message, message_id } = body;

        if (!message) {
            return NextResponse.json({ success: false }, { status: 400 });
        }
        const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;
        const payload: {
            chat_id: string;
            text: string;
            parse_mode: string;
            reply_to_message_id?: number;
        } = {
            chat_id: CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        };
        if (message_id) {
            payload.reply_to_message_id = message_id;
        }
        // Set timeout 4 seconds for Telegram API
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        const data = await response.json();
        const result = data?.result;

        return NextResponse.json({
            success: response.ok,
            message_id: result?.message_id ?? null
        });
    } catch {
        return NextResponse.json({ success: false }, { status: 500 });
    }
};

export { POST };
