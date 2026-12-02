import { NextResponse } from 'next/server';
import { sendClubSms } from '@/lib/sms';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { phone, fullName, birthDate, isNewUser } = body;

    if (!phone) {
      return NextResponse.json({ error: 'شماره تلفن الزامی است.' }, { status: 400 });
    }

    if (isNewUser) {
      await sendClubSms({
        receptor: phone,
        template: 'welcome',
        tokens: {
          token: fullName || 'همراه گرامی',
          token2: '۵۰',
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: 'ورود موفقیت‌آمیز بود.',
    });
  } catch (error) {
    console.error('Login API Error:', error);
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
