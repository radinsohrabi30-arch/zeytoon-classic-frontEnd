'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Utensils, AlertCircle } from 'lucide-react';

interface MenuItem {
  id: number | string;
  title?: string;
  name?: string;
  category?: string;
  price: number | string;
  image?: string;
  description?: string;
  score?: string;
  available?: boolean;
}

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['همه']);
  const [activeCategory, setActiveCategory] = useState<string>('همه');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        setLoading(true);
        setError(null);

        // آدرس روت تعریف‌شده در app.py روی پورت 5001
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://94.184.43.175:5001'}/api/menu`);

        if (!res.ok) {
          throw new Error(`خطای سرور: ${res.status}`);
        }

        const data = await res.json();
        console.log('داده‌های منو از سرور فلاسک:', data);

        const items: MenuItem[] = Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data)
          ? data
          : [];

        setMenuItems(items);

        // استخراج دسته‌بندی‌ها به صورت کاملاً یکتا و بدون تکرار "همه"
        if (Array.isArray(data?.categories) && data.categories.length > 0) {
          const catLabels = data.categories
            .map((c: any) => c.label || c.name || c.id)
            .filter((c: string) => c && c !== 'all' && c !== 'همه');

          setCategories(['همه', ...(Array.from(new Set(catLabels)) as string[])]);
        } else {
          const extracted = Array.from(
            new Set(items.map((item) => item.category).filter(Boolean))
          ) as string[];

          setCategories(['همه', ...extracted.filter((c) => c !== 'همه' && c !== 'all')]);
        }
      } catch (err: any) {
        console.error('خطا در دریافت منو:', err);
        setError(err.message || 'خطا در برقراری ارتباط با سرور');
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  // فیلتر آیتم‌ها بر اساس دسته
  const filteredItems =
    activeCategory === 'همه'
      ? menuItems
      : menuItems.filter((item) => (item.category || '') === activeCategory);

  return (
    <div className="min-h-screen bg-[#0d180e] text-white flex flex-col justify-between selection:bg-[#dfb755] selection:text-black relative overflow-x-hidden">
      {/* هاله‌های نوری پس‌زمینه زیتونی لوکس */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#1f3a22] rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-[#dfb755]/10 rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#162718] rounded-full blur-3xl opacity-40 pointer-events-none" />

      <Header />

      <main className="container mx-auto px-4 py-12 flex-grow relative z-10">
        {/* عنوان صفحه */}
        <div className="text-center mb-10">
          <span className="text-[#dfb755] text-xs sm:text-sm tracking-widest font-semibold uppercase mb-2 inline-block">
            طعم اصیل ایرانی
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-serif text-[#dfb755] tracking-wide mb-4">
            منوی رستوران زیتون کلاسیک
          </h1>
          <p className="text-neutral-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            انتخابی از بهترین کباب‌ها، خوراک‌ها و پیش‌غذاهای اصیل با بالاترین کیفیت
          </p>
        </div>

        {/* لیست دسته‌بندی‌ها */}
        {categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-[#dfb755] to-[#c99f3b] text-black border-[#dfb755] shadow-lg shadow-[#dfb755]/20 scale-105'
                    : 'bg-[#142316]/80 text-neutral-300 border-[#dfb755]/20 hover:border-[#dfb755]/60 hover:text-white backdrop-blur-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* وضعیت لودینگ */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-10 h-10 border-4 border-[#dfb755]/20 border-t-[#dfb755] rounded-full animate-spin mb-4" />
            <p className="text-neutral-400 text-sm">در حال دریافت منوی زیتون...</p>
          </div>
        )}

        {/* نمایش خطا در صورت قطعی بک‌اند */}
        {!loading && error && (
          <div className="max-w-md mx-auto bg-red-950/40 border border-red-500/30 rounded-2xl p-6 text-center shadow-xl backdrop-blur-md">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="text-white font-bold mb-1">خطا در ارتباط با سرور</h3>
            <p className="text-neutral-300 text-xs mb-3">{error}</p>
            <p className="text-xs text-neutral-400">
              مطمئن شوید فلاسک روی آدرس <span className="text-[#dfb755]">94.184.43.175:5001</span> در حال اجراست.
            </p>
          </div>
        )}

        {/* کارت‌های محصولات */}
        {!loading && !error && filteredItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => {
              const title = item.title || item.name || 'غذای بدون عنوان';
              const price = Number(item.price) || 0;
              const imgVal = item.image;
              const isUrl =
                typeof imgVal === 'string' &&
                (imgVal.startsWith('http://') ||
                  imgVal.startsWith('https://') ||
                  imgVal.startsWith('/'));
              const isAvailable = item.available !== false;

              return (
                <div
                  key={item.id || index}
                  className={`bg-[#142316]/75 backdrop-blur-md border rounded-3xl p-5 transition-all duration-300 flex flex-col justify-between group ${
                    isAvailable
                      ? 'border-[#dfb755]/20 hover:border-[#dfb755]/60 hover:shadow-xl hover:shadow-[#dfb755]/10'
                      : 'border-white/10 opacity-75'
                  }`}
                >
                  <div>
                    {/* تصویر محصول */}
                    <div className="w-full h-44 rounded-2xl bg-[#0a130b] border border-[#dfb755]/15 flex items-center justify-center overflow-hidden mb-4 relative">
                      {isUrl ? (
                        <img
                          src={imgVal}
                          alt={title}
                          className={`w-full h-full object-cover transition-transform duration-300 ${
                            isAvailable ? 'group-hover:scale-105' : 'grayscale-[40%]'
                          }`}
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <span
                          className={`text-5xl transition-transform duration-300 ${
                            isAvailable ? 'group-hover:scale-110' : 'grayscale'
                          }`}
                        >
                          {imgVal || '🍲'}
                        </span>
                      )}

                      {/* بج ناموجود روی عکس */}
                      {!isAvailable && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center">
                          <span className="bg-red-900/90 text-red-200 border border-red-500/50 text-xs sm:text-sm font-bold px-3 py-1 rounded-full shadow-lg">
                            ناموجود
                          </span>
                        </div>
                      )}
                    </div>

                    {/* اطلاعات غذا */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3
                        className={`text-lg font-bold font-serif leading-snug transition-colors ${
                          isAvailable
                            ? 'text-white group-hover:text-[#dfb755]'
                            : 'text-neutral-400'
                        }`}
                      >
                        {title}
                      </h3>
                      {item.category && (
                        <span className="text-[11px] bg-[#dfb755]/10 text-[#dfb755] border border-[#dfb755]/30 px-2.5 py-0.5 rounded-full shrink-0 font-medium">
                          {item.category}
                        </span>
                      )}
                    </div>

                    {item.description && (
                      <p className="text-xs text-neutral-300 line-clamp-2 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* قیمت و دکمه سفارش */}
                  <div className="mt-2 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-neutral-400 ml-1">قیمت:</span>
                      <span
                        className={`text-base sm:text-lg font-black ${
                          isAvailable ? 'text-[#dfb755]' : 'text-neutral-400'
                        }`}
                      >
                        {price.toLocaleString('fa-IR')}
                      </span>
                      <span className="text-xs text-neutral-400 mr-1">تومان</span>
                    </div>

                    {isAvailable ? (
                      <a
                        href="/order"
                        className="text-xs bg-gradient-to-r from-[#dfb755] to-[#c99f3b] text-black font-bold px-4 py-2 rounded-xl transition duration-200 inline-block text-center shadow-md shadow-[#dfb755]/20 hover:brightness-110 active:scale-95"
                      >
                        ثبت سفارش
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="text-xs bg-neutral-800 text-neutral-400 border border-white/10 font-bold px-4 py-2 rounded-xl cursor-not-allowed pointer-events-none"
                      >
                        ناموجود
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* در صورتی که آیتمی نبود */}
        {!loading && !error && filteredItems.length === 0 && (
          <div className="max-w-md mx-auto bg-[#142316]/50 border border-[#dfb755]/20 backdrop-blur-md rounded-3xl p-12 text-center shadow-2xl">
            <Utensils className="w-12 h-12 text-[#dfb755]/50 mx-auto mb-4" />
            <p className="text-neutral-300 text-sm">هیچ غذایی در این دسته‌بندی یافت نشد.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
