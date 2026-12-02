'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, User, ShoppingBag, LogOut } from 'lucide-react';


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [userPhone, setUserPhone] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // بررسی وضعیت لاگین بودن کاربر از localStorage
    const savedUser = localStorage.getItem('zeytoon_user_phone');
    if (savedUser) {
      setUserPhone(savedUser);
    }

    const handleStorage = () => {
      setUserPhone(localStorage.getItem('zeytoon_user_phone'));
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('user_login_change', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('user_login_change', handleStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('zeytoon_user_phone');
    localStorage.removeItem('zeytoon_user_data');
    setUserPhone(null);
    window.dispatchEvent(new Event('user_login_change'));
    if (pathname === '/club') {
      window.location.reload();
    }
  };

  const navLinks = [
    { title: 'صفحه اصلی', href: '/' },
    { title:  'منوی رستوران',href: '/menu' },
    { title: 'سفارش آنلاین', href: '/order' },
    { title: 'باشگاه مشتریان', href: '/club' },
    { title: 'گالری تصاویر', href: '/gallery' },
    { title: 'درباره ما', href: '/about' },
    { title: 'تماس با ما', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0d180e]/95 backdrop-blur-md border-b border-[#dfb755]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* لوگو رستوران */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#dfb755]/50 shadow-md">
              <Image 
                src="/logo.jpeg" 
                alt="لوگو زیتون کلاسیک" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[#dfb755] font-black text-lg">رستوران زیتون</span>
              <span className="text-[10px] text-gray-400 tracking-wider">ZEYTOON RESTURANT</span>
            </div>
          </Link>

          {/* منوی دسکتاپ */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition duration-200 py-1 border-b-2 ${
                    isActive 
                      ? 'text-[#dfb755] border-[#dfb755]' 
                      : 'text-gray-300 border-transparent hover:text-[#dfb755] hover:border-[#dfb755]/50'
                  }`}
                >
                  {link.title}
                </Link>
              );
            })}
          </nav>

          {/* دکمه‌های کنترلی سمت چپ */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/order"
              className="flex items-center gap-2 bg-[#dfb755] hover:bg-[#c9a043] text-[#0d180e] px-4 py-2 rounded-xl text-sm font-black transition shadow-lg shadow-[#dfb755]/10"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>سفارش غذا</span>
            </Link>

            {userPhone ? (
              <div className="flex items-center gap-2 bg-[#1b2d1c] border border-[#dfb755]/30 px-3 py-1.5 rounded-xl">
                <Link href="/club" className="flex items-center gap-1.5 text-xs text-gray-200 hover:text-[#dfb755] transition">
                  <User className="w-3.5 h-3.5 text-[#dfb755]" />
                  <span>{userPhone}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  title="خروج از حساب"
                  className="text-red-400 hover:text-red-300 p-1 hover:bg-red-500/10 rounded-lg transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/club"
                className="flex items-center gap-2 border border-[#dfb755]/40 hover:border-[#dfb755] text-[#dfb755] px-3 py-2 rounded-xl text-xs font-bold transition"
              >
                <User className="w-4 h-4" />
                <span>ورود / عضویت</span>
              </Link>
            )}
          </div>

          {/* دکمه منوی موبایل */}
          <div className="md:hidden flex items-center gap-2">
            {userPhone && (
              <button
                onClick={handleLogout}
                title="خروج"
                className="text-red-400 p-2 bg-red-500/10 rounded-xl"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* کشوی منوی موبایل */}
      {isOpen && (
        <div className="md:hidden bg-[#0d180e] border-b border-[#dfb755]/20 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === link.href
                  ? 'bg-[#dfb755]/15 text-[#dfb755]'
                  : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              {link.title}
            </Link>
          ))}
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="/order"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#dfb755] text-[#0d180e] py-2.5 rounded-xl font-bold text-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ثبت سفارش آنلاین</span>
            </Link>
            {userPhone ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 py-2.5 rounded-xl font-bold text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج از حساب ({userPhone})</span>
              </button>
            ) : (
              <Link
                href="/club"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 border border-[#dfb755]/40 text-[#dfb755] py-2.5 rounded-xl font-bold text-sm"
              >
                <User className="w-4 h-4" />
                <span>ورود / عضویت در باشگاه</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
