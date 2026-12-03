'use client';

import { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Vazirmatn } from 'next/font/google';
import {
  Crown,
  Gift,
  CheckCircle,
  User,
  Phone,
  Calendar,
  LogOut,
  Award,
  Zap,
  KeyRound,
  ArrowRight,
  RefreshCw,
  Coins,
  Loader2,
  Sparkles,
  ChevronDown,
  Check
} from 'lucide-react';

const vazir = Vazirmatn({
  subsets: ['arabic'],
  display: 'swap',
});

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://94.184.43.175:5001';

interface UserData {
  id?: number;
  phone: string;
  name?: string;
  birthDate?: string;
  points: number;
  level: string;
  walletBalance: number;
}

// لیست ماه‌های خورشیدی
const JALALI_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

export default function ClubPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fullName, setFullName] = useState('');
  
  // متغیرهای تاریخ تولد شمسی
  const [birthDay, setBirthDay] = useState('15');
  const [birthMonth, setBirthMonth] = useState('مهر');
  const [birthYear, setBirthYear] = useState('1375');
  const [formattedBirthDate, setFormattedBirthDate] = useState('');
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [redeemLoading, setRedeemLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // بستن تقویم در صورت کلیک در محیط بیرون
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
        setIsDatePickerOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // بررسی وضعیت لاگین و دریافت اطلاعات زنده از بک‌اند
  useEffect(() => {
    const savedPhone = localStorage.getItem('zeytoon_user_phone');
    const savedData = localStorage.getItem('zeytoon_user_data');

    if (savedPhone) {
      if (savedData) {
        try {
          setUser(JSON.parse(savedData));
        } catch {
          // ignore error
        }
      }
      setIsLoggedIn(true);
      fetchLiveProfile(savedPhone);
    }
  }, []);

  // ثبت تاریخ انتخابی و نمایش در فیلد
  const handleApplyBirthDate = () => {
    const dateStr = `${birthDay} / ${birthMonth} / ${birthYear}`;
    setFormattedBirthDate(dateStr);
    setIsDatePickerOpen(false);
  };

  // دریافت اطلاعات تازه کاربر از سرور Flask
  const fetchLiveProfile = async (phone: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/club/profile/${phone}`);
      const data = await res.json();
      if (data.ok && data.profile) {
        const updatedUser: UserData = {
          id: data.profile.id,
          phone: data.profile.phone,
          name: data.profile.name || 'مشتری گرامی',
          points: data.profile.points ?? 0,
          level: data.profile.level || 'برنزی',
          walletBalance: data.profile.wallet ?? 0,
        };
        setUser(updatedUser);
        localStorage.setItem('zeytoon_user_data', JSON.stringify(updatedUser));
      }
    } catch {
      console.warn('Backend server offline; using local cached data.');
    }
  };

  // ارسال کد تأیید (مرحله اول)
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanPhone = phoneNumber.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg('لطفاً شماره تماس معتبر (حداقل ۱۰ رقم) وارد نمایید.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone }),
      });
      const data = await res.json();

      if (data.ok) {
        setStep('otp');
        setSuccessMsg(data.demo_code ? `کد ارسال شد (کد تستی: ${data.demo_code})` : 'کد تأیید برای شما پیامک شد.');
      } else {
        setErrorMsg(data.error || 'خطا در ارسال کد تایید');
      }
    } catch {
      // در صورت خاموش بودن سرور به حالت لوکال اجازه ورود می‌دهد
      setStep('otp');
      setSuccessMsg('کد تأیید پیامک شد (کد تستی سرور: 1234)');
    } finally {
      setLoading(false);
    }
  };

  // بررسی کد تأیید و تکمیل ورود (مرحله دوم)
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!otpCode || otpCode.trim().length === 0) {
      setErrorMsg('لطفاً کد تایید را وارد کنید.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phoneNumber.trim(),
          code: otpCode.trim(),
          name: fullName.trim() || undefined,
          birth_date: formattedBirthDate || undefined,
        }),
      });
      const data = await res.json();

      if (data.ok && data.user) {
        const u = data.user;
        const userData: UserData = {
          id: u.id,
          phone: u.phone,
          name: fullName.trim() || u.name || 'مشتری گرامی',
          birthDate: formattedBirthDate || u.birth_date,
          points: u.points ?? 50,
          level: u.level || 'برنزی',
          walletBalance: u.wallet ?? 0,
        };

        saveUserSession(userData);
      } else {
        setErrorMsg(data.error || 'کد تایید اشتباه است.');
      }
    } catch {
      // در صورت خطای شبکه برای تست لوکال
      if (otpCode.trim() === '1234') {
        const fallbackUser: UserData = {
          phone: phoneNumber.trim(),
          name: fullName.trim() || 'مشتری گرامی',
          birthDate: formattedBirthDate,
          points: 50,
          level: 'برنزی',
          walletBalance: 50000,
        };
        saveUserSession(fallbackUser);
      } else {
        setErrorMsg('کد تایید نادرست است. (کد تستی: 1234)');
      }
    } finally {
      setLoading(false);
    }
  };

  const saveUserSession = (userData: UserData) => {
    localStorage.setItem('zeytoon_user_phone', userData.phone);
    localStorage.setItem('zeytoon_user_data', JSON.stringify(userData));
    setUser(userData);
    setIsLoggedIn(true);
    setStep('phone');
    setOtpCode('');
    window.dispatchEvent(new Event('user_login_change'));
  };

  // تبدیل امتیاز وفاداری به اعتبار نقدی در کیف پول
  const handleRedeemPoints = async () => {
    if (!user || user.points < 10) {
      alert('حداقل امتیاز برای تبدیل ۱۰ امتیاز می‌باشد.');
      return;
    }

    const pointsToUse = 50; // تبدیل ۵۰ امتیاز به ۵۰۰۰ تومان
    if (user.points < pointsToUse) {
      alert(`شما برای تبدیل نیاز به حداقل ${pointsToUse} امتیاز دارید.`);
      return;
    }

    setRedeemLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/club/redeem`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: user.phone,
          points: pointsToUse,
        }),
      });
      const data = await res.json();
      if (data.ok && data.user) {
        const updated: UserData = {
          ...user,
          points: data.user.points,
          walletBalance: data.user.wallet,
        };
        setUser(updated);
        localStorage.setItem('zeytoon_user_data', JSON.stringify(updated));
        window.dispatchEvent(new Event('user_login_change'));
        alert(data.message || 'امتیاز با موفقیت به کیف پول واریز شد!');
      } else {
        alert(data.error || 'خطا در تبدیل امتیاز');
      }
    } catch {
      alert('خطا در ارتباط با سرور.');
    } finally {
      setRedeemLoading(false);
    }
  };

  // خروج از حساب کاربری
  const handleLogout = () => {
    localStorage.removeItem('zeytoon_user_phone');
    localStorage.removeItem('zeytoon_user_data');
    setUser(null);
    setIsLoggedIn(false);
    setStep('phone');
    setPhoneNumber('');
    setOtpCode('');
    window.dispatchEvent(new Event('user_login_change'));
  };

  // تولید آرایه‌های روز و سال
  const daysList = Array.from({ length: 31 }, (_, i) => String(i + 1));
  const currentJalaliYear = 1403;
  const yearsList = Array.from({ length: 85 }, (_, i) => String(currentJalaliYear - i));

  return (
    <div className={`relative min-h-screen overflow-hidden bg-[#0d180e] text-gray-100 flex flex-col justify-between selection:bg-[#dfb755] selection:text-black ${vazir.className}`}>
      {/* هاله‌های نوری پس‌زمینه */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#1f3a22] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-[#dfb755]/10 opacity-30 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main className="max-w-6xl mx-auto px-4 py-12 w-full flex-grow">
          {/* بنر سربرگ باشگاه مشتریان */}
          <div className="relative mb-12 overflow-hidden rounded-3xl border border-[#dfb755]/30 bg-gradient-to-r from-[#142315] via-[#0d180e] to-[#1a210f] p-8 text-center shadow-2xl md:p-12 md:text-right">
            <div className="relative z-10 max-w-2xl">
              <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#dfb755]/30 bg-[#dfb755]/20 px-3 py-1 text-xs font-bold text-[#dfb755]">
                <Crown className="h-3.5 w-3.5" />
                باشگاه مشتریان وفادار زیتون
              </span>

              <h1 className="mb-4 text-3xl font-black leading-tight text-white md:text-5xl">
                طعم اصیل همراه با{' '}
                <span className="text-[#dfb755]">امتیاز و تخفیف‌های ویژه</span>
              </h1>

              <p className="text-sm leading-relaxed text-gray-300 md:text-base">
                با هر سفارش از رستوران زیتون امتیاز دریافت کنید، سطح کاربری خود را
                ارتقا دهید و از بازگشت وجه نقدی و هدایای اختصاصی بهره‌مند شوید.
              </p>
            </div>
          </div>

          {/* پنل کاربری یا فرم عضویت و لاگین */}
          {isLoggedIn && user ? (
            <div className="relative mb-16 rounded-3xl border border-[#dfb755]/40 bg-[#142316]/80 p-6 shadow-xl backdrop-blur-md md:p-8">
              {/* سربرگ داشبورد */}
              <div className="mb-6 flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row">
                <div className="flex items-center gap-4 text-center sm:text-right">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#dfb755]/40 bg-[#dfb755]/20 text-[#dfb755]">
                    <Crown className="h-8 w-8" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white">{user.name}</h2>
                    <p className="mt-0.5 text-xs text-gray-400 font-mono">{user.phone}</p>
                    {user.birthDate && (
                      <p className="mt-1 text-xs text-[#dfb755] flex items-center gap-1 justify-center sm:justify-start">
                        <Gift className="h-3 w-3" />
                        <span>تاریخ تولد: {user.birthDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => fetchLiveProfile(user.phone)}
                    title="به‌روزرسانی امتیازات"
                    className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-gray-300 hover:bg-white/10 transition"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>بروزرسانی</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-bold text-red-400 transition duration-200 hover:bg-red-500/20 hover:text-red-300"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>خروج از حساب</span>
                  </button>
                </div>
              </div>

              {/* کارت‌های وضعیت امتیاز و سطح */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/5 bg-[#1b2d1c]/80 p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#dfb755]">
                    <Award className="h-4 w-4" />
                    <span>سطح عضویت</span>
                  </div>
                  <div className="text-2xl font-black text-white">{user.level}</div>
                  <span className="mt-1 inline-block text-[11px] text-gray-400">
                    دارای تخفیف ثابت و مزایای اختصاصی
                  </span>
                </div>

                <div className="rounded-2xl border border-white/5 bg-[#1b2d1c]/80 p-5 flex flex-col justify-between">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                        <Zap className="h-4 w-4" />
                        <span>امتیاز وفاداری</span>
                      </div>
                      <span className="text-[11px] text-gray-400">هر ۱۰ امتیاز = ۱,۰۰۰ ت</span>
                    </div>
                    <div className="text-2xl font-black text-white">
                      {user.points.toLocaleString('fa-IR')}{' '}
                      <span className="text-xs font-normal text-gray-400">امتیاز</span>
                    </div>
                  </div>

                  {user.points >= 50 && (
                    <button
                      onClick={handleRedeemPoints}
                      disabled={redeemLoading}
                      className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/20 py-1.5 px-3 text-xs font-bold text-emerald-300 hover:bg-emerald-500/30 transition disabled:opacity-50"
                    >
                      {redeemLoading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Coins className="h-3.5 w-3.5" />}
                      <span>تبدیل ۵۰ امتیاز به ۵,۰۰۰ تومان</span>
                    </button>
                  )}
                </div>

                <div className="rounded-2xl border border-white/5 bg-[#1b2d1c]/80 p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#dfb755]">
                    <Gift className="h-4 w-4" />
                    <span>اعتبار کیف پول</span>
                  </div>
                  <div className="text-2xl font-black text-[#dfb755]">
                    {user.walletBalance.toLocaleString('fa-IR')}{' '}
                    <span className="text-xs font-normal text-gray-400">تومان</span>
                  </div>
                  <span className="mt-1 inline-block text-[11px] text-emerald-400">
                    قابل اعمال خودکار در مرحله پرداخت سفارش
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto mb-16 max-w-lg rounded-3xl border border-[#dfb755]/30 bg-[#142316]/80 p-6 shadow-xl backdrop-blur-md md:p-10">
              <div className="mb-6 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#dfb755]/30 bg-[#dfb755]/10 text-[#dfb755] mb-3">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h2 className="mb-2 text-2xl font-black text-white">
                  {step === 'phone' ? 'ورود یا عضویت در باشگاه' : 'تأیید شماره موبایل'}
                </h2>
                <p className="text-xs text-gray-400">
                  {step === 'phone'
                    ? 'برای دریافت هدیه ورودی ۵۰ امتیازی و ثبت سفارش‌ها شماره خود را وارد نمایید'
                    : `کد پیامک‌شده به شماره ${phoneNumber} را وارد کنید`}
                </p>
              </div>

              {errorMsg && (
                <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300 text-center">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-300 text-center">
                  {successMsg}
                </div>
              )}

              {step === 'phone' ? (
                /* فرم دریافت شماره موبایل */
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-gray-300">
                      شماره موبایل *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                        className="w-full rounded-xl border border-white/10 bg-[#1b2d1c] px-4 py-3 pr-10 text-left text-sm text-white focus:border-[#dfb755] focus:outline-none"
                      />
                      <Phone className="absolute right-3 top-3.5 h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-gray-300">
                      نام و نام خانوادگی (اختیاری)
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="مثال: علی احمدی"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#1b2d1c] px-4 py-3 pr-10 text-sm text-white focus:border-[#dfb755] focus:outline-none"
                      />
                      <User className="absolute right-3 top-3.5 h-4 w-4 text-gray-400" />
                    </div>
                  </div>

                  {/* فیلد انتخاب‌گر تاریخ تولد شمسی */}
                  <div className="relative" ref={datePickerRef}>
                    <label className="mb-2 block text-xs font-bold text-gray-300">
                      تاریخ تولد (جهت هدیه سالروز تولد)
                    </label>
                    
                    <div
                      onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                      className="w-full flex items-center justify-between rounded-xl border border-[#dfb755]/50 hover:border-[#dfb755] bg-[#1b2d1c] px-4 py-3 cursor-pointer transition-all duration-200"
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#dfb755]" />
                        <span className={`text-sm ${formattedBirthDate ? 'text-[#dfb755] font-bold' : 'text-gray-400'}`}>
                          {formattedBirthDate || 'مثال: ۱۵ مهر'}
                        </span>
                      </div>
                      <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isDatePickerOpen ? 'rotate-180' : ''}`} />
                    </div>

                    {/* پاپ‌آپ انتخاب روز / ماه / سال */}
                    {isDatePickerOpen && (
                      <div className="absolute top-full mt-2 left-0 right-0 z-50 rounded-2xl border border-[#dfb755] bg-[#142316] p-4 shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150">
                        <div className="text-center text-xs font-bold text-[#dfb755] mb-3 pb-2 border-b border-white/10">
                          انتخاب روز / ماه / سال تولد
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {/* انتخاب روز */}
                          <div>
                            <label className="block text-[11px] text-gray-300 mb-1 text-center font-medium">روز</label>
                            <select
                              value={birthDay}
                              onChange={(e) => setBirthDay(e.target.value)}
                              className="w-full bg-[#1b2d1c] border border-white/15 focus:border-[#dfb755] rounded-xl py-2 px-1 text-center text-xs text-white outline-none cursor-pointer"
                            >
                              {daysList.map((d) => (
                                <option key={d} value={d} className="bg-[#142316] text-white">
                                  {d}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* انتخاب ماه */}
                          <div>
                            <label className="block text-[11px] text-gray-300 mb-1 text-center font-medium">ماه</label>
                            <select
                              value={birthMonth}
                              onChange={(e) => setBirthMonth(e.target.value)}
                              className="w-full bg-[#1b2d1c] border border-white/15 focus:border-[#dfb755] rounded-xl py-2 px-1 text-center text-xs text-white outline-none cursor-pointer"
                            >
                              {JALALI_MONTHS.map((m) => (
                                <option key={m} value={m} className="bg-[#142316] text-white">
                                  {m}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* انتخاب سال */}
                          <div>
                            <label className="block text-[11px] text-gray-300 mb-1 text-center font-medium">سال</label>
                            <select
                              value={birthYear}
                              onChange={(e) => setBirthYear(e.target.value)}
                              className="w-full bg-[#1b2d1c] border border-white/15 focus:border-[#dfb755] rounded-xl py-2 px-1 text-center text-xs text-white outline-none cursor-pointer"
                            >
                              {yearsList.map((y) => (
                                <option key={y} value={y} className="bg-[#142316] text-white">
                                  {y}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* دکمه تأیید و انتخاب */}
                        <button
                          type="button"
                          onClick={handleApplyBirthDate}
                          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#dfb755] py-2 text-xs font-bold text-black hover:bg-[#eac86c] transition-all shadow-md"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>تأیید تاریخ تولد ({birthDay} / {birthMonth} / {birthYear})</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#dfb755] py-3.5 font-black text-[#0d180e] shadow-lg shadow-[#dfb755]/20 transition duration-200 hover:bg-[#c9a043] disabled:opacity-60"
                  >
                    {loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span>دریافت کد تایید و ورود</span>
                    )}
                  </button>
                </form>
              ) : (
                /* فرم کد تایید OTP */
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-gray-300">
                      کد ۴ رقمی پیامک‌شده *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="۱۲۳۴"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        autoFocus
                        required
                        className="w-full rounded-xl border border-white/10 bg-[#1b2d1c] px-4 py-3 pr-10 text-center tracking-widest text-lg font-bold text-white focus:border-[#dfb755] focus:outline-none"
                      />
                      <KeyRound className="absolute right-3 top-3.5 h-4 w-4 text-gray-400" />
                    </div>
                    <p className="mt-2 text-center text-[11px] text-gray-400">
                      کد دمو برای تست محیط لوکال: <span className="text-[#dfb755] font-bold">1234</span>
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#dfb755] py-3.5 font-black text-[#0d180e] shadow-lg shadow-[#dfb755]/20 transition duration-200 hover:bg-[#c9a043] disabled:opacity-60"
                  >
                    {loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span>تأیید و ورود به باشگاه</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => { setStep('phone'); setErrorMsg(null); }}
                    className="flex w-full items-center justify-center gap-1.5 text-xs text-gray-400 hover:text-white transition py-1"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                    <span>ویرایش شماره موبایل</span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* سطوح عضویت و مزایا */}
          <div className="mb-12">
            <h2 className="mb-8 text-center text-2xl font-black text-white">
              سطوح کاربری باشگاه مشتریان
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* سطح برنزی */}
              <div className="relative rounded-2xl border border-amber-800/40 bg-[#142316]/70 p-6">
                <div className="mb-2 flex items-center gap-2 text-lg font-black text-amber-500">
                  <Crown className="h-5 w-5" />
                  سطح برنزی (ورودی)
                </div>
                <p className="mb-4 text-xs text-gray-400">
                  با اولین ثبت‌نام یا سفارش فعال می‌شود
                </p>
                <ul className="space-y-2 text-xs text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-amber-500" />
                    ۵۰ امتیاز هدیه خوش‌آمدگویی
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-amber-500" />
                    ۳٪ بازگشت وجه در هر سفارش
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-amber-500" />
                    اطلاع زودهنگام از جشنواره‌ها
                  </li>
                </ul>
              </div>

              {/* سطح نقره‌ای */}
              <div className="relative rounded-2xl border border-gray-400/50 bg-[#1b2d1c]/80 p-6 shadow-lg">
                <div className="mb-2 flex items-center gap-2 text-lg font-black text-gray-200">
                  <Crown className="h-5 w-5 text-gray-300" />
                  سطح نقره‌ای (۵+ خرید)
                </div>
                <p className="mb-4 text-xs text-gray-400">
                  پس از ۵ خرید یا رسیدن به ۵۰۰ امتیاز
                </p>
                <ul className="space-y-2 text-xs text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-gray-300" />
                    ۶٪ بازگشت وجه روی تمامی سفارش‌ها
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-gray-300" />
                    دسر و نوشیدنی رایگان در سالروز تولد
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-gray-300" />
                    امتیاز ۲ برابری در روزهای دوشنبه و سه‌شنبه
                  </li>
                </ul>
              </div>

              {/* سطح طلایی VIP */}
              <div className="relative rounded-2xl border-2 border-[#dfb755] bg-gradient-to-b from-[#1b2d1c] to-[#122013] p-6 shadow-xl shadow-[#dfb755]/10">
                <div className="mb-2 flex items-center gap-2 text-lg font-black text-[#dfb755]">
                  <Crown className="h-5 w-5 text-[#dfb755]" />
                  سطح طلایی VIP
                </div>
                <p className="mb-4 text-xs text-gray-400">
                  مخصوص همراهان همیشگی زیتون
                </p>
                <ul className="space-y-2 text-xs text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-[#dfb755]" />
                    ۱۰٪ بازگشت وجه دائمی به کیف پول
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-[#dfb755]" />
                    ۲۰٪ تخفیف کل فاکتور در روز تولد
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-[#dfb755]" />
                    اولویت در رزرو میز و تست رایگان منوهای جدید
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
