import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // آدرس سرور فلسک (در حالت لوکال پورت ۵۰۰۰)
    const backendRes = await fetch('http://94.184.43.175:5001/api/menu', {
      cache: 'no-store' // برای دریافت آخرین تغییرات و عدم کش شدن
    });

    if (!backendRes.ok) {
      throw new Error('خطا در دریافت داده‌ها از بک‌اند');
    }

    const data = await backendRes.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching menu:', error);
    return NextResponse.json({ categories: [], items: [] }, { status: 500 });
  }
}
