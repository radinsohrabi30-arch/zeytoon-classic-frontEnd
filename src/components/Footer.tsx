'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Phone, MapPin, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-[#0d180e] text-[#e0d8c3] overflow-hidden border-t border-[#1a2e1c]">
      {/* خط نورانی طلایی در بالای فوتر */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#dfb755]/40 to-transparent"></div>
      
      {/* المان‌های نوری پس‌زمینه */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#dfb755]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#142416] rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* ستون اول: درباره برند و آیکون اینستاگرام */}
          <div className="flex flex-col justify-between p-6 rounded-2xl bg-[#111f13]/60 border border-[#1d3520] backdrop-blur-sm shadow-xl space-y-6">
            <div className="space-y-3">
              <span className="text-[10px] tracking-[0.25em] text-[#dfb755]/70 uppercase block font-serif">Classic Restaurant</span>
              <h3 className="text-2xl font-serif text-[#dfb755] tracking-wide">زیتون کلاسیک</h3>
              <p className="text-[#a39b85] text-xs leading-relaxed">
                تجربه‌ای متمایز از اصیل‌ترین طعم‌های سنتی در فضایی مدرن و دلنشین. ما به هنر میزبانی متعهدیم.
              </p>
            </div>
            
            {/* فقط آیکون دایره‌ای اینستاگرام */}
            <div className="pt-2">
              <a
                href="https://instagram.com/zeytoonrestaurant"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @zeytoonrestaurant"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#162919] border border-[#dfb755]/40 hover:bg-[#dfb755] transition-all duration-300 shadow-md group"
              >
                <svg
                  className="w-5 h-5 stroke-[#dfb755] group-hover:stroke-[#0d180e] transition-colors duration-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* ستون دوم: دسترسی سریع */}
          <div className="p-6 rounded-2xl bg-[#111f13]/40 border border-[#1d3520]/60 backdrop-blur-sm">
            <h4 className="text-[#dfb755] font-serif text-base mb-5 tracking-wider border-b border-[#1d3520] pb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dfb755]"></span>
              دسترسی سریع
            </h4>
            <ul className="space-y-3 text-sm text-[#a39b85]">
              {[
                { name: 'صفحه اصلی', href: '/' },
                { name: 'منوی رستوران', href: '/menu' },
                { name: 'گالری تصاویر', href: '/gallery' },
                { name: 'درباره ما', href: '/about' },
                { name: 'تماس با ما', href: '/contact' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-[#dfb755] hover:translate-x-[-4px] transition-all duration-300 flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-[#dfb755]/30 rounded-full group-hover:bg-[#dfb755] transition-colors"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون سوم: ساعات کاری */}
          <div className="p-6 rounded-2xl bg-[#111f13]/40 border border-[#1d3520]/60 backdrop-blur-sm">
            <h4 className="text-[#dfb755] font-serif text-base mb-5 tracking-wider border-b border-[#1d3520] pb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dfb755]"></span>
              ساعات کاری
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 text-[#a39b85] items-start">
                <div className="p-2 rounded-lg bg-[#162919] text-[#dfb755] mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-sm space-y-1">
                  <p className="text-[#e0d8c3] font-medium">همه‌روزه (شنبه تا جمعه)</p>
                  <p className="text-xs text-[#a39b85]">۱۰:۰۰ الی ۲۲:۰۰</p>
                </div>
              </div>
            </div>
          </div>

          {/* ستون چهارم: اطلاعات تماس */}
          <div className="p-6 rounded-2xl bg-[#111f13]/40 border border-[#1d3520]/60 backdrop-blur-sm">
            <h4 className="text-[#dfb755] font-serif text-base mb-5 tracking-wider border-b border-[#1d3520] pb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#dfb755]"></span>
              اطلاعات تماس
            </h4>
            <div className="space-y-4 text-sm text-[#a39b85]">
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-[#162919] text-[#dfb755] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="leading-relaxed text-xs">تبریز، بلوار هفت تیر، نرسیده به بیمارستان شمس، دوازده متری پزشکان</p>
              </div>
              <div className="flex gap-3 items-start pt-1">
                <div className="p-2 rounded-lg bg-[#162919] text-[#dfb755] shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1 text-xs">
                  <a href="tel:04136583131" className="hover:text-[#dfb755] transition">۰۴۱ - ۳۶۵۸۳۱۳۱</a>
                  <a href="tel:04136583132" className="hover:text-[#dfb755] transition">۰۴۱ - ۳۶۵۸۳۱۳۲</a>
                  <a href="tel:09143173540" className="hover:text-[#dfb755] transition">۰۹۱۴ - ۳۱۷ - ۳۵۴۰</a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* نوار پایینی کپی‌رایت و امضای طراح */}
        <div className="border-t border-[#1d3520] mt-16 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-[#a39b85]/80 gap-4">
          <p>© {new Date().getFullYear()} تمامی حقوق محفوظ است برای مجموعه رستوران‌های زیتون کلاسیک.</p>
          
          {/* امضای برنامه‌نویس با نشان RS */}
          <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#111f13] border border-[#dfb755]/20 text-[#a39b85]">
            <span>طراحی و پیاده‌سازی توسط</span>
            <span className="text-[#dfb755] font-semibold hover:text-white transition cursor-default">
              رادین سهرابی اصل
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
