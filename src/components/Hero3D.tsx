'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  BookOpen,
  Utensils,
  Star,
  ShieldCheck,
  Award,
  Flame,
} from 'lucide-react';

export default function Hero3D() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6 pt-12 pb-16 bg-[#0a130b]">
      {/* هاله‌های نوری پس‌زمینه */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#1f3a22] rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-[#dfb755]/10 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* ستون متن و دکمه‌ها */}
        <div className="lg:col-span-7 text-center lg:text-right space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1b2d1c] border border-[#dfb755]/30 text-[#dfb755] text-xs font-semibold shadow-inner">
            <Star className="w-3.5 h-3.5 fill-[#dfb755]" />
            <span>تجربه‌ای متفاوت از شکوه و طعم اصیل در تبریز</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight font-serif">
              رستوران <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#dfb755] via-[#f7e4a6] to-[#dfb755]">
                زیتـون تبـریز
              </span>
            </h1>

            <div className="inline-flex items-center gap-2 pt-1">
              <span className="h-px w-6 bg-[#dfb755]/50 hidden sm:inline-block" />
              <p className="text-sm sm:text-base font-serif text-[#dfb755] font-semibold tracking-wide">
                به مدیریت سهرابی اصل
              </p>
              <span className="h-px w-6 bg-[#dfb755]/50 hidden sm:inline-block" />
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-300 max-w-xl mx-auto lg:mx-0 leading-8 text-justify lg:text-right">
            فضایی مجلل و کلاسیک در قلب تبریز؛ تجربهٔ طعم اصیل کباب‌های سنتی
            آذربایجان، طبخ‌شده روی زغال طبیعی با گوشت تازه و برنج درجه یک ایرانی.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/order"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#dfb755] to-[#c99f3b] text-black font-bold text-sm hover:brightness-110 transition shadow-xl shadow-[#dfb755]/20 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>سفارش آنلاین غذا</span>
            </Link>

            <Link
              href="/menu"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#142315] border border-[#dfb755]/40 text-[#dfb755] font-bold text-sm hover:bg-[#1b2d1c] transition active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>مشاهده کاتالوگ منو</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-6 border-t border-white/10 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#dfb755]" />
              <span>گوشت تازه کشتار روز</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#dfb755]" />
              <span>پخت روی زغال طبیعی</span>
            </div>
            <div className="flex items-center gap-2">
              <Utensils className="w-4 h-4 text-[#dfb755]" />
              <span>آشپزخانه استاندارد</span>
            </div>
          </div>
        </div>

        {/* ستون کارت بصری با لوگوی رسمی رستوران */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 sm:w-80 min-h-[24rem] rounded-3xl bg-gradient-to-b from-[#1b2d1c] to-[#142315] border-2 border-[#dfb755]/30 p-6 flex flex-col items-center justify-between text-center shadow-2xl shadow-black/80 group hover:border-[#dfb755]/70 transition duration-500">
            
            {/* دایره لوگو با حاشیه طلایی */}
            <div className="relative w-36 h-36 rounded-full bg-[#0d180e] border-2 border-[#dfb755]/50 overflow-hidden shadow-inner group-hover:scale-105 transition duration-500 flex items-center justify-center">
              <Image
                src="/logo.jpeg"
                alt="لوگوی رستوران زیتون کلاسیک"
                fill
                sizes="144px"
                className="object-cover"
                priority
                unoptimized
              />
            </div>

            <div className="space-y-2 mt-5">
              <span className="text-xs text-[#dfb755] tracking-widest uppercase font-semibold">
                ZEYTOON CLASSIC
              </span>
              <h3 className="text-2xl font-black text-white">
                طعم اصیل کباب تبریز
              </h3>
              <p className="text-xs text-gray-400">
                سالن اختصاصی پذیرایی و ضیافت‌های مجلل
              </p>

              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0d180e]/90 border border-[#dfb755]/40 text-[11px] text-[#dfb755] font-medium">
                  <Award className="w-3 h-3 text-[#dfb755]" />
                  <span>مدیریت: سهرابی اصل</span>
                </span>
              </div>
            </div>

            <div className="w-full bg-[#0d180e]/70 border border-white/5 rounded-2xl p-3 flex justify-around text-xs text-gray-300 mt-6">
              <div>
                <span className="block text-[#dfb755] font-bold text-sm">
                  ۴.۸ / ۵
                </span>
                <span>رضایت مهمانان</span>
              </div>

              <div className="border-r border-white/10" />

              <div>
                <span className="block text-[#dfb755] font-bold text-sm">
                  ۱۰۰٪
                </span>
                <span>گوشت گرم روز</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
