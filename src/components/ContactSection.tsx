'use client'

import React, { useState } from 'react'
import { Phone, MapPin, Clock, Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  })

  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    try {
      // آدرس اندپوینت بک‌اند فلاسک (در صورت نیاز پورت یا دامنه سرور را تنظیم کنید)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL 
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/contact` 
        : 'http://94.184.43.175:5001/api/contact'

      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setStatus({
          type: 'success',
          message: 'پیام شما با موفقیت ارسال شد. در اسرع وقت با شما تماس خواهیم گرفت.'
        })
        // ریست کردن فرم
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: '',
          message: ''
        })
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'خطا در ثبت پیام. لطفاً دوباره تلاش کنید.'
        })
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message: 'خطا در برقراری ارتباط با سرور. لطفاً اتصال اینترنت خود را بررسی کنید.'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 bg-primary-950 border-t border-primary-800/40 relative" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* هدر بخش تماس */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent-400 font-semibold tracking-wider text-sm">ارتباط با ما</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">میزبان لحظات شیرین شما هستیم</h2>
          <p className="text-gray-400 text-sm">جهت رزرو میز، سفارش‌های شرکتی یا انتقادات و پیشنهادات با ما در تماس باشید.</p>
        </div>

        {/* کارت‌های اطلاعات تماس */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* کارت ۱: ساعات کاری */}
          <div className="bg-primary-900/60 border border-primary-800/60 rounded-2xl p-6 text-center hover:border-accent-500/50 transition shadow-lg">
            <div className="w-12 h-12 mx-auto rounded-xl bg-accent-500/10 text-accent-400 flex items-center justify-center mb-4">
              <Clock size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">ساعات پذیرایی</h3>
            <p className="text-gray-300 text-sm font-medium">همه‌روزه (شنبه تا جمعه)</p>
            <p className="text-gray-400 text-xs mt-1">نهار و شام: ۱۰:۰۰ الی ۲۲:۰۰</p>
          </div>

          {/* کارت ۲: آدرس */}
          <div className="bg-primary-900/60 border border-primary-800/60 rounded-2xl p-6 text-center hover:border-accent-500/50 transition shadow-lg">
            <div className="w-12 h-12 mx-auto rounded-xl bg-accent-500/10 text-accent-400 flex items-center justify-center mb-4">
              <MapPin size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">آدرس رستوران</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              تبریز، بلوار هفت تیر، نرسیده به بیمارستان شمس، دوازده متری پزشکان، رستوران زیتون
            </p>
          </div>

          {/* کارت ۳: تلفن‌ها */}
          <div className="bg-primary-900/60 border border-primary-800/60 rounded-2xl p-6 text-center hover:border-accent-500/50 transition shadow-lg">
            <div className="w-12 h-12 mx-auto rounded-xl bg-accent-500/10 text-accent-400 flex items-center justify-center mb-4">
              <Phone size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">تلفن‌های تماس</h3>
            <div className="flex flex-col space-y-1 text-sm text-gray-300">
              <a href="tel:04136583131" className="hover:text-accent-400 transition">۰۴۱-۳۶۵۸۳۱۳۱</a>
              <a href="tel:04136583132" className="hover:text-accent-400 transition">۰۴۱-۳۶۵۸۳۱۳۲</a>
              <a href="tel:09143173540" className="hover:text-accent-400 transition">۰۹۱۴۳۱۷۳۵۴۰</a>
            </div>
          </div>
        </div>

        {/* فرم ارسال پیام */}
        <div className="max-w-3xl mx-auto bg-primary-900/70 border border-primary-800/80 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-sm">
          <div className="mb-8 text-center sm:text-right">
            <h3 className="text-2xl font-bold text-white mb-2">ارسال پیام یا نظر</h3>
            <p className="text-gray-400 text-sm">فرم زیر را تکمیل کنید؛ پیام شما بلافاصله توسط مدیریت رستوران دریافت می‌شود.</p>
          </div>

          {/* پیام وضعیت (موفقیت / خطا) */}
          {status && (
            <div
              className={`p-4 rounded-xl mb-6 flex items-start gap-3 text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-950/70 border border-emerald-600/50 text-emerald-200'
                  : 'bg-rose-950/70 border border-rose-600/50 text-rose-200'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* نام و نام خانوادگی */}
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  نام و نام خانوادگی <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="مثال: علی محمدی"
                  className="w-full bg-primary-950/80 border border-primary-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition"
                />
              </div>

              {/* شماره تماس */}
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  شماره موبایل <span className="text-rose-400">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  dir="ltr"
                  className="w-full bg-primary-950/80 border border-primary-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 text-right focus:outline-none focus:border-accent-500 transition"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* ایمیل (اختیاری) */}
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  ایمیل (اختیاری)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@mail.com"
                  dir="ltr"
                  className="w-full bg-primary-950/80 border border-primary-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 text-right focus:outline-none focus:border-accent-500 transition"
                />
              </div>

              {/* موضوع پیام */}
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-2">
                  موضوع پیام
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="مثال: انتقاد، پیشنهاد، رزرو..."
                  className="w-full bg-primary-950/80 border border-primary-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition"
                />
              </div>
            </div>

            {/* متن پیام */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-2">
                متن پیام <span className="text-rose-400">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="پیام یا نظر خود را اینجا بنویسید..."
                className="w-full bg-primary-950/80 border border-primary-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent-500 transition resize-none"
              />
            </div>

            {/* دکمه ارسال */}
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3.5 bg-accent-500 hover:bg-accent-600 disabled:opacity-50 text-white font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-accent-500/20"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>در حال ارسال پیام...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>ارسال پیام</span>
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}
