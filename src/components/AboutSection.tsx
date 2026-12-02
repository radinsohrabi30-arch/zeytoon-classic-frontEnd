'use client';
import { Sparkles, Trees, UtensilsCrossed, HeartHandshake } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 bg-[#0a130b] border-t border-[#dfb755]/15 text-[#f4f6f0]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs bg-[#1b2d1c] text-[#dfb755] border border-[#dfb755]/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            داستان رستوران زیتون 
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">درباره رستوران زیتون</h2>
          <p className="text-sm text-gray-400 mt-2">
            رستوران مدرن-سنتی زیتون با سابقه‌ای درخشان، در محیطی آرام و دل‌انگیز میزبان قدم‌های شماست.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* متن اصلی درباره ما */}
          <div className="lg:col-span-7 bg-[#142315] border border-[#dfb755]/20 rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-xl">
            <div className="space-y-4 text-sm leading-8 text-gray-300 text-justify">
              <p>
                محیط سنتی و کلاسیک <strong className="text-[#dfb755]">زیتون</strong>، با وجود طراوت درختان همیشه‌سبز و استوایی مانند درختان موز، بنجامین، فیکوس آفریقایی، آمستر، کاج مطبق، افوربیا، کاکتوس و آگاو، فضایی بهاری همچون جنگل‌های بی‌بدیل آذربایجان را هدیه چشمان مهمانان خود می‌کند.
              </p>
              <p>
                محیطی رویایی که با وجود پرندگانی زیبا و آزاد که مهمان سخاوت بی‌دریغ شما هستند و آذوقه خود را از سفره میهمانان عزیز <strong className="text-[#dfb755]">زیتون</strong> تأمین می‌کنند و همین‌طور وجود برکه‌هایی زیبا و پر آب مملو از ماهی‌های مسحورکننده، شما را به دل طبیعت مهمان می‌نماید.
              </p>
              <p>
                مناظر هنرمندانه و دلنشین و نیز تابلو-مجسمه‌های زیبای دیواری در کنار سفره پربرکت این رستوران، زیبایی محیط <strong className="text-[#dfb755]">زیتون</strong> را دوچندان می‌کند.
              </p>
              <p className="pt-2 border-t border-white/10 text-xs text-gray-400">
                منوی <strong className="text-[#dfb755]">زیتون</strong> یکی از کامل‌ترین و لذیذترین منوهای غذاهای سنتی و ملل است که متناسب با ذائقه اصیل در بهترین و استانداردترین شکل ممکن طبخ و سرو می‌گردد. شعار ما، آرامش و رضایت خاطر شماست.
              </p>
            </div>
          </div>

          {/* کارت‌های ویژگی‌های کلیدی */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-[#142315]/80 border border-white/5 p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1b2d1c] border border-[#dfb755]/30 flex items-center justify-center shrink-0 text-[#dfb755]">
                <Trees className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">فضای سبز و باغ استوایی</h4>
                <p className="text-xs text-gray-400 leading-relaxed">انواع گیاهان کمیاب، صدای آرامش‌بخش آب و پرندگان آزاد در فضای رستوران</p>
              </div>
            </div>

            <div className="bg-[#142315]/80 border border-white/5 p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1b2d1c] border border-[#dfb755]/30 flex items-center justify-center shrink-0 text-[#dfb755]">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">طبخ با روغن زیتون فرابکر</h4>
                <p className="text-xs text-gray-400 leading-relaxed">استفاده از تازه‌ترین گوشت روز و ادویه‌جات طبیعی بدون افزودنی‌های غیرمجاز</p>
              </div>
            </div>

            <div className="bg-[#142315]/80 border border-white/5 p-6 rounded-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#1b2d1c] border border-[#dfb755]/30 flex items-center justify-center shrink-0 text-[#dfb755]">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base mb-1">میزبانی VIP و تشریفات</h4>
                <p className="text-xs text-gray-400 leading-relaxed">برگزاری جلسات، دورهمی‌های خانوادگی و تشریفات ویژه در فضایی مجلل</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
