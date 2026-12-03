'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Hero3D from '@/components/Hero3D';
import Footer from '@/components/Footer';
import { 
  ArrowLeft, 
  ChevronRight, 
  ChevronLeft, 
  BookOpen, 
  PhoneCall, 
  Sparkles, 
  Award, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';

interface SlideItem {
  id: number | string;
  src: string;
  title: string;
  enTag: string;
}

const fallbackSlides: SlideItem[] = [
  {
    id: 'f1',
    src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1920&auto=format&fit=crop',
    title: 'کباب برگ ممتاز و شیشلیک درباری',
    enTag: 'ROYAL CHARCOAL GRILL',
  },
  {
    id: 'f2',
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop',
    title: 'شکوه میزبانی در عمارتی اصیل',
    enTag: 'HERITAGE & AMBIANCE',
  },
  {
    id: 'f3',
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1920&auto=format&fit=crop',
    title: 'سینی‌های شاهانه و ضیافت‌های تبریز',
    enTag: 'AZERBAIJANI CUISINE',
  },
];

const SLIDE_DURATION = 4500; // مدت‌زمان هر اسلاید به میلی‌ثانیه

export default function Home() {
  const [slides, setSlides] = useState<SlideItem[]>(fallbackSlides);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // ۱. دریافت تصاویر از API گالری فلاسک
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://94.184.43.175:5001'}/api/gallery`);
        if (!res.ok) throw new Error('API fetch failed');

        const data = await res.json();
        if (data.success && Array.isArray(data.images) && data.images.length > 0) {
          const apiSlides: SlideItem[] = data.images.map((img: any) => ({
            id: img.id,
            src: img.imageUrl,
            title: img.title || 'طعم ماندگار زیتون کلاسیک',
            enTag: img.tag ? img.tag.toUpperCase() : 'ZEYTOON CLASSIC ARCHIVE',
          }));
          setSlides(apiSlides);
        }
      } catch {
        console.warn('API گالری متصل نیست؛ اسلایدهای لوکس پیش‌فرض لود شدند.');
      }
    };

    fetchGallery();
  }, []);

  // توابع هدایت اسلایدها
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // ۲. مدیریت اتوماتیک و قطعی تایمر اسلایدر
  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (slides.length > 1) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, SLIDE_DURATION);
    }
  }, [slides.length, nextSlide]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer, currentSlide]);

  const handleManualSlide = (index: number) => {
    setCurrentSlide(index);
    resetTimer();
  };

  const handleNext = () => {
    nextSlide();
    resetTimer();
  };

  const handlePrev = () => {
    prevSlide();
    resetTimer();
  };

  const activeSlide = slides[currentSlide] || slides[0];

  return (
    <main className="min-h-screen bg-[#09120a] text-white selection:bg-[#dfb755] selection:text-black overflow-x-hidden">
      <Header />
      <Hero3D />

      {/* ============================================================== */}
      {/* سکشن گالری و اسلایدر خودکار فوق‌لوکس (ژورنالی Naoto Fukasawa) */}
      {/* ============================================================== */}
      <section className="relative w-full py-10 lg:py-16 px-4 sm:px-6 lg:px-12 max-w-[1700px] mx-auto">
        {/* نور پس‌زمینه آمبینت لوکس */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#dfb755]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#163519]/25 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative rounded-[2.5rem] bg-gradient-to-b from-[#111e13]/90 via-[#0d180e]/95 to-[#09120a] border border-[#dfb755]/25 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-2xl">
          
          {/* خط باریک پروگرس‌بار طلایی برای نمایش زمان تعویض خودکار */}
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#dfb755]/10 z-30 overflow-hidden">
            <div 
              key={currentSlide} 
              className="h-full bg-gradient-to-r from-[#c59c38] via-[#dfb755] to-[#f4e29c] animate-[progress_4.5s_linear_forwards]" 
            />
          </div>

          <div className="flex flex-col-reverse lg:flex-row min-h-[580px] lg:h-[76vh] max-h-[860px]">

            {/* ستون راست: متن ژورنالی و اکشن‌ها */}
            <div className="w-full lg:w-[42%] xl:w-[35%] p-8 sm:p-12 lg:p-14 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#dfb755]/15 bg-gradient-to-b from-black/25 to-black/60 relative z-20">
              
              {/* نشان اصالت و مدیریت */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#dfb755] animate-ping" />
                  <span className="text-[11px] font-mono tracking-[0.3em] text-[#dfb755] uppercase font-bold">
                    ZEYTOON CLASSIC CUISINE
                  </span>
                </div>

                <div className="inline-block px-3 py-1 rounded-full bg-[#dfb755]/10 border border-[#dfb755]/30">
                  <span className="text-xs font-serif text-[#dfb755] font-medium tracking-wide">
                    به مدیریت سهرابی اصل
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-l from-white via-[#f3eed9] to-[#dfb755] leading-[1.25] pt-2">
                  طعم اصیل <br />
                  کباب‌های ناب تبریز
                </h2>

                <div className="flex items-center gap-2 pt-1">
                  <div className="w-14 h-[2px] bg-[#dfb755]" />
                  <div className="w-3 h-[2px] bg-[#dfb755]/40" />
                </div>
              </div>

              {/* بخش توضیحات و دکمه سفارش */}
              <div className="my-8 space-y-6">
                <p className="text-[#cbc4b1] text-sm sm:text-base leading-relaxed text-justify font-light">
                  تجربه شکوه طعم کباب‌های دست‌چین شده با مرغوب‌ترین گوشت تازه گوسفندی، پخت سنتی بر روی زغال چوب و عطر دل‌انگیز برنج ناب ایرانی.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/menu"
                    className="relative group overflow-hidden inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#dfb755] via-[#edd084] to-[#dfb755] text-[#0d180e] font-extrabold text-sm shadow-[0_10px_30px_rgba(223,183,85,0.25)] hover:shadow-[0_15px_35px_rgba(223,183,85,0.4)] transition-all duration-300 hover:scale-[1.02] active:scale-95"
                  >
                    <span className="relative z-10">مشاهده منو و سفارش آنلاین</span>
                    <ArrowLeft className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:-translate-x-1.5" />
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  </Link>

                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-[#dfb755]/30 hover:border-[#dfb755] hover:bg-[#dfb755]/10 text-white font-medium text-sm transition-all duration-300"
                  >
                    <span>داستان عمارت</span>
                  </Link>
                </div>
              </div>

              {/* کنترلر اسلایدر، شماره‌گذار و دکمه‌های ناوبری */}
              <div className="pt-6 border-t border-[#dfb755]/15 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-xs font-mono text-[#dfb755]">
                    <span className="text-lg font-black text-[#dfb755]">
                      0{currentSlide + 1}
                    </span>
                    <span className="opacity-40 text-neutral-400"> / 0{slides.length}</span>
                  </div>

                  {/* ایندیکاتور خطی ژورنالی */}
                  <div className="flex items-center gap-1.5 mr-2">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleManualSlide(idx)}
                        aria-label={`اسلاید ${idx + 1}`}
                        className={`h-[3px] rounded-full transition-all duration-500 cursor-pointer ${
                          idx === currentSlide
                            ? 'w-8 bg-[#dfb755]'
                            : 'w-2 bg-[#dfb755]/25 hover:bg-[#dfb755]/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* دکمه‌های چپ و راست با گلس فریم */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    aria-label="اسلاید قبلی"
                    className="w-9 h-9 rounded-full border border-[#dfb755]/30 hover:border-[#dfb755] hover:bg-[#dfb755]/15 flex items-center justify-center text-[#dfb755] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="اسلاید بعدی"
                    className="w-9 h-9 rounded-full border border-[#dfb755]/30 hover:border-[#dfb755] hover:bg-[#dfb755]/15 flex items-center justify-center text-[#dfb755] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* ستون چپ: فریم عکس سینمایی تمام‌عرض */}
            <div className="relative flex-1 h-[400px] sm:h-[480px] lg:h-full overflow-hidden bg-[#060c07]">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    unoptimized
                    priority={index === 0}
                    className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                      index === currentSlide ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  {/* گرادیان سینمایی */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09120a] via-black/20 to-black/40" />
                </div>
              ))}

              {/* کپسول شناور اطلاعات اسلاید */}
              <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-10 z-20 pointer-events-none">
                <div className="px-5 py-3 rounded-2xl bg-black/75 backdrop-blur-xl border border-[#dfb755]/35 shadow-[0_15px_30px_rgba(0,0,0,0.8)] flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#dfb755]/15 border border-[#dfb755]/30 flex items-center justify-center text-[#dfb755]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono tracking-[0.25em] text-[#dfb755] uppercase font-bold">
                      {activeSlide.enTag}
                    </p>
                    <p className="text-sm sm:text-base font-serif text-white font-semibold mt-0.5">
                      {activeSlide.title}
                    </p>
                  </div>
                </div>
              </div>

              {/* نشان اصالت تبریز در گوشه بالا */}
              <div className="absolute top-6 left-6 z-20 pointer-events-none">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#dfb755]/90">
                  <Award className="w-3.5 h-3.5 text-[#dfb755]" />
                  <span>PREMIUM QUALITY GUARANTEED</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* ردیف آیکون‌ها و نقاط قوت مجموعه */}
      {/* ============================================================== */}
      <section className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-12 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { title: 'طبخ با زغال طبیعی', desc: 'عطر و طعم اصیل کباب‌های سنتی', icon: Sparkles },
            { title: 'مواد اولیه دست‌چین', desc: 'گوشت گرم و برنج صددرصد ایرانی', icon: ShieldCheck },
            { title: 'ارسال سریع و گرم', desc: 'بسته‌بندی بهداشتی و حرارتی اختصاصی', icon: Clock },
            { title: 'اصالت هنر تبریز', desc: 'طبخ زیر نظر اساتید برجسته آذربایجان', icon: Award },
          ].map((item, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-[#101b12]/60 border border-[#dfb755]/15 hover:border-[#dfb755]/40 transition-all duration-300 backdrop-blur-md flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#dfb755]/10 border border-[#dfb755]/20 flex items-center justify-center text-[#dfb755] shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-serif">{item.title}</h4>
                <p className="text-xs text-neutral-400 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* بخش کارت‌های دسترسی سریع (درباره ما و تماس) */}
      {/* ============================================================== */}
      <section className="py-14 max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <Link
            href="/about"
            className="group relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#122014]/80 to-[#0b140d]/90 border border-[#dfb755]/20 hover:border-[#dfb755]/60 transition-all duration-500 backdrop-blur-xl flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#dfb755]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#dfb755]/15 transition-all duration-500" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#dfb755]/10 border border-[#dfb755]/30 flex items-center justify-center text-[#dfb755] mb-6 group-hover:scale-110 group-hover:bg-[#dfb755] group-hover:text-black transition-all duration-500 shadow-lg">
                <BookOpen className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono tracking-widest text-[#dfb755] uppercase block mb-1">
                DISCOVER OUR STORY
              </span>
              <h3 className="text-2xl font-bold font-serif text-white mb-3 group-hover:text-[#dfb755] transition-colors">
                درباره عمارت و رستوران زیتون
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed max-w-md">
                آشنایی با تاریخچه میزبانی، سرآشپزان زبده، اصالت تبریز و استانداردهای والای تشریفات در مجموعه کلاسیک زیتون.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 text-[#dfb755] text-sm font-bold">
              <span>مطالعه سرگذشت رستوران</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform duration-300" />
            </div>
          </Link>

          <Link
            href="/contact"
            className="group relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#122014]/80 to-[#0b140d]/90 border border-[#dfb755]/20 hover:border-[#dfb755]/60 transition-all duration-500 backdrop-blur-xl flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-44 h-44 bg-[#dfb755]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#dfb755]/15 transition-all duration-500" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#dfb755]/10 border border-[#dfb755]/30 flex items-center justify-center text-[#dfb755] mb-6 group-hover:scale-110 group-hover:bg-[#dfb755] group-hover:text-black transition-all duration-500 shadow-lg">
                <PhoneCall className="w-7 h-7" />
              </div>
              <span className="text-xs font-mono tracking-widest text-[#dfb755] uppercase block mb-1">
                RESERVATIONS & VISITS
              </span>
              <h3 className="text-2xl font-bold font-serif text-white mb-3 group-hover:text-[#dfb755] transition-colors">
                اطلاعات تماس و موقعیت مکانی
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed max-w-md">
                رزرو میز اختصاصی برای مجالس و ضیافت‌ها، ساعات کاری، شماره‌های تماس و مسیریابی مستقیم به عمارت زیتون.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 text-[#dfb755] text-sm font-bold">
              <span>مشاهده اطلاعات و رزرو</span>
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform duration-300" />
            </div>
          </Link>

        </div>
      </section>

      <Footer />
    </main>
  );
}
