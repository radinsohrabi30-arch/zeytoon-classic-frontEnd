'use client';

import React, { useState, useEffect } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Camera, Image as ImageIcon, Loader2, X, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: number | string;
  title: string;
  imageUrl?: string;
  image?: string;
  desc?: string;
}

// داده‌های پیش‌فرض در صورت نبود تصویر در دیتابیس
const fallbackGallery: GalleryItem[] = [
  { id: 1, title: 'سالن اصلی و برکه مرکزی', desc: 'محیط سرسبز با درختان استوایی و پرندگان آزاد' },
  { id: 2, title: 'کباب کوبیده و شیشلیک مخصوص', desc: 'طبخ با گوشت تازه کشتار روز و برنج زعفرانی' },
  { id: 3, title: 'آلاچیق‌های اختصاصی باغ', desc: 'مناسب برای مهمانی‌ها و دورهمی‌های خانوادگی' },
  { id: 4, title: 'سینی ویژه سرآشپز زیتون', desc: 'ترکیب کباب برگ، جوجه ترش و ماهی قزل‌آلا' },
  { id: 5, title: 'آب‌نما و ماهیان مسحورکننده', desc: 'حس آرامش آبشار و صدای آب در تمام نقاط سالن' },
  { id: 6, title: 'بخش کافی‌شاپ و دسرهای آذربایجان', desc: 'سرو انواع باقلوا، چای دبش و نوشیدنی‌های طبیعی' },
];

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const BACKEND_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://94.184.43.175:5001';

  const resolveImageUrl = (item: GalleryItem | null): string | null => {
    if (!item) return null;
    const path = item.imageUrl || item.image;
    if (!path) return null;
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${BACKEND_BASE}${cleanPath}`;
  };

  useEffect(() => {
    async function fetchGallery() {
      try {
        const res = await fetch(`${BACKEND_BASE}/api/gallery`, {
          cache: 'no-store',
        });
        
        if (!res.ok) {
          throw new Error(`خطای سرور: ${res.status}`);
        }

        const data = await res.json();
        if (data && Array.isArray(data.images) && data.images.length > 0) {
          setImages(data.images);
        } else {
          setImages(fallbackGallery);
        }
      } catch (err) {
        console.error('خطا در دریافت تصاویر گالری از سرور:', err);
        setImages(fallbackGallery);
      } finally {
        setLoading(false);
      }
    }

    fetchGallery();
  }, [BACKEND_BASE]);

  const activeModalUrl = resolveImageUrl(selectedImage);

  return (
    <main className="min-h-screen bg-[#0d180e] text-[#f4f6f0]">
      <Header />

      {/* هدر صفحه */}
      <section className="py-16 bg-gradient-to-b from-[#142315] to-[#0d180e] border-b border-[#dfb755]/20 text-center px-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1b2d1c] border border-[#dfb755]/30 text-[#dfb755] text-xs font-semibold mb-4">
          <Camera className="w-3.5 h-3.5" />
          تصاویر مجموعه زیتون
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-white">گالری رستوران زیتون</h1>
        <p className="text-gray-400 text-sm mt-3 max-w-xl mx-auto">
          گوشه‌ای از زیبایی‌های فضای شیک و غذاهای اصیل زیتون کلاسیک
        </p>
      </section>

      {/* گرید تصاویر */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#dfb755]" />
            <p className="text-sm">در حال بارگذاری تصاویر گالری...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((item) => {
              const fullImageUrl = resolveImageUrl(item);

              return (
                <div
                  key={item.id}
                  onClick={() => fullImageUrl && setSelectedImage(item)}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#142315] h-72 flex flex-col justify-end p-5 transition-all duration-300 hover:border-[#dfb755]/60 hover:shadow-xl hover:shadow-[#dfb755]/5 cursor-pointer"
                >
                  {/* عکس پس‌زمینه */}
                  {fullImageUrl ? (
                    <img
                      src={fullImageUrl}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#102012] to-stone-900 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-[#dfb755]/30" />
                    </div>
                  )}

                  {/* لایه گرادینت تیره جهت وضوح متن */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />

                  {/* محتوا و عنوان روی کارت */}
                  <div className="relative z-10 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white group-hover:text-[#dfb755] transition-colors line-clamp-1">
                        {item.title}
                      </h3>
                      {fullImageUrl && (
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#dfb755] text-black p-1.5 rounded-full shadow">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    {item.desc && (
                      <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
                        {item.desc}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* مودال پیش‌نمایش تصویر (Lightbox) */}
      {selectedImage && activeModalUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#142315] border border-[#dfb755]/40 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 left-4 z-10 p-2 bg-black/60 hover:bg-black text-white rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[75vh] w-full flex items-center justify-center bg-black/40 overflow-hidden">
              <img
                src={activeModalUrl}
                alt={selectedImage.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 bg-[#0d180e] border-t border-white/10 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-white">{selectedImage.title}</h4>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
