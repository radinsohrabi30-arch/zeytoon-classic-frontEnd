'use client';
import { Image as ImageIcon } from 'lucide-react';

const galleryItems = [
  { id: 1, title: 'سالن اصلی و برکه مرکزی', tag: 'فضای داخلی', aspect: 'col-span-1 md:col-span-2 row-span-2', bg: 'from-emerald-950 to-green-900', icon: '🌿' },
  { id: 2, title: 'کباب برگ و شیشلیک مخصوص', tag: 'غذاهای سنتی', aspect: 'col-span-1', bg: 'from-amber-950 to-stone-900', icon: '🥩' },
  { id: 3, title: 'آلاچیق‌های اختصاصی باغ', tag: 'فضای باز', aspect: 'col-span-1', bg: 'from-zinc-900 to-green-950', icon: '🏡' },
  { id: 4, title: 'سینی مخصوص سرآشپز زیتون', tag: 'منوی ویژه', aspect: 'col-span-1 md:col-span-2', bg: 'from-stone-900 to-emerald-950', icon: '✨' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 px-6 bg-[#0d180e] border-t border-[#dfb755]/15 text-[#f4f6f0]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-[#1b2d1c] text-[#dfb755] border border-[#dfb755]/30 mb-3">
            <ImageIcon className="w-3.5 h-3.5" />
            نگاهی به مجموعه
          </span>
          <h2 className="text-3xl font-extrabold text-white">گالری تصاویر زیتون</h2>
          <p className="text-xs text-gray-400 mt-2">تصاویری از محیط سرسبز، طراحی تلفیقی مدرن-سنتی و غذاهای زیتون</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${item.bg} p-6 flex flex-col justify-between hover:border-[#dfb755]/50 transition duration-300 ${item.aspect}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-[#dfb755] border border-white/10">
                  {item.tag}
                </span>
                <span className="text-3xl filter drop-shadow">{item.icon}</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#dfb755] transition">{item.title}</h3>
                <p className="text-xs text-gray-400 mt-1">زیتون کلاسیک • تبریز - سردرود</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
