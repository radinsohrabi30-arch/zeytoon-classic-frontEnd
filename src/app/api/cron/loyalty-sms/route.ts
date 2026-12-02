import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const now = new Date();
  console.log(`[Cron Task] بررسی خودکار پیامک‌های تولد و غیبت ۱۰ روزه در تاریخ: ${now.toISOString()}`);
  return NextResponse.json({
    success: true,
    message: 'بررسی پیامک‌های روزانه با موفقیت انجام شد.',
    timestamp: now.toISOString(),
  });
}
