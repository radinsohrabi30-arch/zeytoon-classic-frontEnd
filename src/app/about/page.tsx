import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Sparkles, HeartHandshake, UtensilsCrossed } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0d180e] text-[#f4f6f0]">
      <Header />

      {/* بنر بالای صفحه */}
      <section className="relative py-16 bg-gradient-to-b from-[#142315] to-[#0d180e] border-b border-[#dfb755]/20 text-center px-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1b2d1c] border border-[#dfb755]/30 text-[#dfb755] text-xs font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          اصالت، طبیعت و آرامش
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-white">درباره رستوران زیتون</h1>
        <p className="text-gray-400 text-sm mt-3 max-w-xl mx-auto">
          رستوران مدرن-سنتی زیتون با سابقه‌ای درخشان، در محیطی آرام و دل‌انگیز میزبان قدم‌های شماست.
        </p>
      </section>

      {/* متن اصلی درباره ما */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <div className="bg-[#142315] border border-[#dfb755]/20 rounded-3xl p-8 md:p-12 shadow-2xl space-y-6 text-gray-200 leading-9 text-justify text-base md:text-lg">

          <p className="font-semibold text-[#dfb755] text-xl text-right">
            رستورانِ سنتی «زیتون» تبریز — پنجاه سال میزبانیِ اصالت و مهمان‌نوازی.
          </p>

          <p className="font-medium text-[#dfb755] leading-9">
            <strong className="text-white font-bold">دیباچه</strong>
          </p>

          <p>
            سپاس بی‌کران آن یگانه بی‌همتا را که خوانِ نعمت گسترد و سفره‌ی مهمان‌نوازی را در سرزمین ما آیین ساخت.
          </p>

          <p>
            داستانِ «زیتون» حکایتِ نیم قرن ایستادگی است؛ حکایتِ آن روزگار که <strong className="text-[#dfb755] font-bold">خاندانِ سهرابی‌اصل</strong>، با دلی دریایی و کاسه‌ای پُر، در دلِ کوچه‌های کهنِ تبریز دیگی بر آتش نهادند و پیمانی بستند که تا به امروز استوار مانده است. آنان مهمان‌نوازی را نه حرفه‌ای برای گذرانِ روزگار، که میراثی از نیاکانِ سرفراز و آیینی از دودمانِ خویش دانستند؛ و نامِ «زیتون» را به‌یُمنِ صلح و برکت و درختِ سایه‌گسترِ ماندگاری برگزیدند.
          </p>

          <p>
            نیم قرن سپری شد؛ زمستان‌ها و بهارها گذشتند، و درختِ زیتون در خاکِ پربارِ تبریز چنان ریشه دواند که امروز سایه‌اش پناهِ دوست‌دارانِ اصالت است. از آن روزِ نخستین تا این دمِ حاضر، طعمِ غذاهای ایرانی و آذری بر همان اصولِ کهن پخته می‌شود؛ بر دستورپخت‌هایی که سینه‌به‌سینه و دهان‌به‌دهان از نسل پیشین به نسل پسین رسیده است. دیگ‌های مسی همچنان بر آتش می‌رقصند و بویِ نان و ادویه، همان حکایتِ دیرین را باز می‌گویند.
          </p>

          <p>
            این‌کجا، آستانِ دورهمیِ خانواده‌ها و میعادگاهِ دوستان است؛ جایی که بزرگان، مِهرِ خاطراتِ جوانی را در کام می‌جویند و جوانان، اصالت و سنجیدگی را در فضایی خوش‌آذین و دل‌آرام تجربه می‌کنند. زیتون را دکوراسیونی است برگرفته از فرهنگِ دیرینه و رنگ‌وبویِ آذربایجان؛ سایه‌بانی فراخ بر لحظه‌های سبکِ شما.
          </p>

          <p>
            و ما، وارثانِ همان راه و رهروانِ همان آیین، همچنان بر آن پیمان استواریم: به‌کار بردنِ تازه‌ترین و پاک‌ترین مواد، پاسداشتِ رسومِ اصیلِ طبخ، و میزبانی از شما با عشق و احترام. پس از پنجاه سال، هنوز خانه‌ی شما را خانه‌ی خویش می‌دانیم و سفره‌ی زیتون را سفره‌ی خود.
          </p>

          <div className="p-6 rounded-2xl bg-[#1b2d1c] border border-white/10 mt-6">
            <p className="text-[#dfb755] font-medium leading-8">
              <strong className="text-white font-bold">رستورانِ سنتی «زیتون» تبریز</strong> — میراثِ خاندان سهرابی‌اصل؛ پنجاه سال میزبانیِ اصالت و مهمان‌نوازی.
            </p>
          </div>

        </div>

        {/* ویژگی‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-[#142315] border border-white/10 rounded-2xl p-6 text-center">
            <Sparkles className="w-8 h-8 text-[#dfb755] mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">طعم اصیل غذاهای ایرانی</h3>
            <p className="text-xs text-gray-400">مواد اولیه تازه و دستورپخت‌های اصیل، با دقت و عشق آماده می‌شوند</p>
          </div>

          <div className="bg-[#142315] border border-white/10 rounded-2xl p-6 text-center">
            <UtensilsCrossed className="w-8 h-8 text-[#dfb755] mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">منوی کامل سنتی و مدرن</h3>
            <p className="text-xs text-gray-400">طبخ استاندارد مطابق اصیل‌ترین ذائقه ایرانی</p>
          </div>

          <div className="bg-[#142315] border border-white/10 rounded-2xl p-6 text-center">
            <HeartHandshake className="w-8 h-8 text-[#dfb755] mx-auto mb-3" />
            <h3 className="text-white font-bold mb-2">میزبانی مجلل</h3>
            <p className="text-xs text-gray-400">فضایی دل‌انگیز و آرام برای جمع‌های صمیمی و خانوادگی</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
