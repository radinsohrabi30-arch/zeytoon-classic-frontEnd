import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://94.184.43.175:5001';
    const res = await fetch(`${backendUrl}/api/gallery`, {
      cache: 'no-store'
    });

    if (!res.ok) {
      throw new Error('خطا در دریافت تصاویر از سرور');
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, images: [], message: error.message },
      { status: 500 }
    );
  }
}
