'use client';

import Footer from '@/components/Footer';
import { useState } from 'react';
import Header from '@/components/Header';
import { Clock, Navigation, Phone, Send, CheckCircle2, Sparkles, MapPin, Loader2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://94.184.43.175:5001'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success !== false) {
        setStatus({
          type: 'success',
          message: 'پیام شما با موفقیت دریافت شد. به زودی با شما تماس خواهیم گرفت.',
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'خطا در ثبت پیام. لطفاً دوباره تلاش کنید.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'خطا در برقراری ارتباط با سرور. لطفاً از روشن بودن بک‌بند مطمئن شوید.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0d180e] text-[#f4f6f0]">
      <Header />

      {/* Header Banner */}
      <section className="relative py-14 bg-gradient-to-b from-[#142315] to-[#0d180e] border-b border-[#dfb755]/20 text-center px-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1b2d1c] border border-[#dfb755]/30 text-[#dfb755] text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          ارتباط مستقیم و رزرو
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">تماس با ما</h1>
        <p className="text-gray-400 text-sm mt-3 max-w-lg mx-auto">
          مشتاقانه آماده پاسخگویی به سوالات، نظرات و رزرو میزهای اختصاصی شما هستیم.
        </p>
      </section>

      <section className="py-14 px-6 max-w-6xl mx-auto">
        {/* 3 Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-14">
          
          {/* Working Hours */}
          <div className="bg-[#142315] border border-white/10 hover:border-[#dfb755]/40 rounded-3xl p-8 text-center flex flex-col items-center justify-center transition duration-300 shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-[#1b2d1c] border border-[#dfb755]/40 text-[#dfb755] flex items-center justify-center mb-4 shadow-inner">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black text-white mb-3">ساعت کاری</h3>
            <p className="text-xs text-gray-400 mb-2 font-medium">همه روزه (شنبه تا جمعه)</p>
            <div className="space-y-1 text-sm font-semibold text-[#dfb755]">
              <p>نهار و شام : <span className="text-white">۱۰:۰۰ الی ۲۲:۰۰</span></p>
            </div>
          </div>

          {/* Address */}
          <div className="bg-[#1b2d1c] rounded-3xl p-8 text-center flex flex-col items-center justify-center shadow-2xl border-2 border-[#dfb755]/60 transform md:-translate-y-2 relative overflow-hidden">
            <div className="w-14 h-14 rounded-2xl bg-[#dfb755] text-black flex items-center justify-center mb-4 shadow-lg shadow-[#dfb755]/30">
              <Navigation className="w-7 h-7 fill-black" />
            </div>
            <h3 className="text-2xl font-black text-white mb-2">آدرس رستوران</h3>
            <p className="text-sm text-gray-200 leading-relaxed font-medium">
              تبریز، بلوار هفت تیر، نرسیده به بیمارستان شمس
            </p>
            <p className="text-xs text-[#dfb755] mt-1 font-semibold">دوازده متری پزشکان، رستوران زیتون</p>
          </div>

          {/* Contact Details */}
          <div className="bg-[#142315] border border-white/10 hover:border-[#dfb755]/40 rounded-3xl p-8 text-center flex flex-col items-center justify-center transition duration-300 shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-[#1b2d1c] border border-[#dfb755]/40 text-[#dfb755] flex items-center justify-center mb-4 shadow-inner">
              <Phone className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black text-white mb-3">اطلاعات تماس</h3>
            <div className="text-sm text-gray-300 mb-2 flex flex-col gap-1 items-center" dir="ltr">
              <span className="font-bold text-[#dfb755] hover:text-[#eed188] transition">۰۴۱-۳۶۵۸۳۱۳۱</span>
              <span className="font-bold text-[#dfb755] hover:text-[#eed188] transition">۰۴۱-۳۶۵۸۳۱۳۲</span>
              <span className="font-bold text-white hover:text-[#dfb755] transition">۰۹۱۴۳۱۷۳۵۴۰</span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-1" dir="ltr">
              zeytoonresturant@gmail.com
            </p>
          </div>

        </div>

        {/* Map & Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-white/10">
          
          {/* Map with Neshan & Google Maps Actions */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[460px] bg-[#142315] relative group">
            <iframe
              title="موقعیت مکانی رستوران زیتون کلاسیک تبریز"
              src="https://maps.google.com/maps?q=38.072,46.327&hl=fa&z=17&output=embed"
              className="w-full h-full border-0 opacity-90 contrast-125 transition-opacity duration-300"
              loading="lazy"
            ></iframe>

            <div className="absolute top-3 right-3 bg-[#0d180e]/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/15 text-xs font-semibold text-[#dfb755] shadow-lg flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              رستوران زیتون کلاسیک
            </div>

            <div className="absolute bottom-4 right-4 left-4 flex flex-wrap items-center gap-2.5 z-10">
              <a
                href="https://neshan.org/maps/places/036a8de1756593a3674afbe03a821eca#c38.072-46.327-18z-0p"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#dfb755] hover:bg-[#eed188] text-black font-bold text-sm shadow-xl shadow-black/50 backdrop-blur-md transition-all active:scale-95"
              >
                <Navigation className="w-4 h-4 fill-black" />
                مسیریابی در نشان
              </a>

              <a
                href="https://maps.google.com/?q=38.072,46.327"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-3 rounded-2xl bg-black/80 hover:bg-black/95 text-stone-200 border border-white/20 text-xs font-medium shadow-lg backdrop-blur-md transition-all active:scale-95"
              >
                گوگل مپ
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-6 bg-[#142315] border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-2 text-right">سؤالات خود را از ما بپرسید</h3>
            <p className="text-xs text-gray-400 mb-6 text-right">پیام خود را ثبت کنید تا در اسرع وقت با شما ارتباط بگیریم.</p>

            {status && (
              <div className={`mb-5 p-4 rounded-2xl text-sm font-semibold flex items-center gap-2 border ${
                status.type === 'success'
                  ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                  : 'bg-red-950/80 border-red-500/50 text-red-300'
              }`}>
                {status.type === 'success'
                  ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  : <AlertCircle className="w-5 h-5 text-red-400" />}
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  placeholder="نام و نام خانوادگی"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0d180e] border border-white/10 focus:border-[#dfb755] rounded-2xl px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none transition shadow-inner"
                />
              </div>

              <div>
                <input
                  type="tel"
                  required
                  placeholder="شماره تماس (مثال: ۰۹۱۲۳۴۵۶۷۸۹)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0d180e] border border-white/10 focus:border-[#dfb755] rounded-2xl px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none transition shadow-inner text-right"
                  dir="rtl"
                />
              </div>

              <div>
                <textarea
                  rows={4}
                  required
                  placeholder="متن پیام یا درخواست شما..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#0d180e] border border-white/10 focus:border-[#dfb755] rounded-2xl px-5 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none transition resize-none shadow-inner"
                ></textarea>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#dfb755] hover:bg-[#eed188] disabled:opacity-60 disabled:cursor-not-allowed text-black font-bold rounded-2xl text-sm transition duration-200 shadow-lg shadow-[#dfb755]/20 active:scale-95"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>{loading ? 'در حال ارسال...' : 'ارسال پیام'}</span>
                </button>
              </div>
            </form>
          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}
