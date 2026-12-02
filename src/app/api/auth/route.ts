import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({
    status: 'success',
    message: 'خوش آمدید به باشگاه وفاداری زیتون کلاسیک',
    user: { username: body.username || 'کاربر VIP', points: 150 }
  });
}
