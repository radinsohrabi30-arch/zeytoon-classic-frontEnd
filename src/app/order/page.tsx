'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AddressModal from '@/components/AddressModal';
import { Vazirmatn } from 'next/font/google';
import {
  Bike,
  UtensilsCrossed,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  CreditCard,
  Clock,
  Loader2,
  ChefHat,
  PackageCheck,
  AlertCircle,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  MapPin,
  Phone,
  User,
  Coins,
  Store,
} from 'lucide-react';

const vazir = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://94.184.43.175:5001';

interface MenuItem {
  id: number | string;
  title: string;
  category: string;
  price: number;
  description?: string;
  points?: number;
  available?: boolean | number | string | null;
  is_available?: boolean | number | string | null;
  status?: string | boolean | number | null;
}

interface CartItem {
  id: number | string;
  title: string;
  price: number;
  count: number;
  points: number;
}

interface SelectedAddress {
  address: string;
  details: string;
  title: string;
  phone: string;
  latitude: number;
  longitude: number;
}

const ORDER_STEPS = [
  {
    id: 'pending',
    label: 'ثبت در سیستم',
    desc: 'تأیید و صدور فاکتور',
    icon: Clock,
  },
  {
    id: 'preparing',
    label: 'آماده‌سازی',
    desc: 'سفارش در آشپزخانه در حال آماده‌شدن است',
    icon: ChefHat,
  },
  {
    id: 'ready',
    label: 'آماده',
    desc: 'سفارش آمادهٔ تحویل است',
    icon: CheckCircle2,
  },
  {
    id: 'delivering',
    label: 'در حال ارسال',
    desc: 'سفارش در مسیر تحویل است',
    icon: Bike,
  },
  {
    id: 'delivered',
    label: 'تحویل‌شده',
    desc: 'سفارش تحویل داده شده است',
    icon: PackageCheck,
  },
] as const;

const CANCELLED_MESSAGE = 'سفارش شما از طرف رستوران لغو شد';

const normalizeOrderStatus = (status: string | null | undefined) =>
  String(status ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\u200d\u200e\u200f]/g, ' ')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const getOrderStepIndex = (status: string | null | undefined): number => {
  const value = normalizeOrderStatus(status);
  const matches = (...keywords: string[]) =>
    keywords.some((keyword) =>
      value.includes(normalizeOrderStatus(keyword))
    );

  if (
    matches(
      'delivered',
      'completed',
      'fulfilled',
      'تحویل شده',
      'تحویل شد',
      'تحویل داده شده',
      'تحویل داده شد'
    )
  ) {
    return ORDER_STEPS.findIndex((step) => step.id === 'delivered');
  }

  if (
    matches(
      'delivering',
      'out for delivery',
      'on the way',
      'dispatching',
      'dispatched',
      'در حال ارسال',
      'در مسیر',
      'ارسال شده'
    )
  ) {
    return ORDER_STEPS.findIndex((step) => step.id === 'delivering');
  }

  if (
    matches(
      'preparing',
      'processing',
      'cooking',
      'in preparation',
      'آماده سازی',
      'در حال پخت'
    )
  ) {
    return ORDER_STEPS.findIndex((step) => step.id === 'preparing');
  }

  if (
    matches(
      'ready',
      'ready for pickup',
      'آماده تحویل',
      'آماده'
    )
  ) {
    return ORDER_STEPS.findIndex((step) => step.id === 'ready');
  }

  if (
    matches(
      'pending',
      'placed',
      'received',
      'new',
      'ثبت سفارش',
      'ثبت شده',
      'در انتظار'
    )
  ) {
    return ORDER_STEPS.findIndex((step) => step.id === 'pending');
  }

  return 0;
};

const isCancelledStatus = (status: string | null | undefined): boolean => {
  if (!status) return false;

  const value = String(status).trim().toLowerCase();
  const cancelledKeywords = [
    'cancelled',
    'canceled',
    'cancel',
    'order_cancelled',
    'cancelled_by_restaurant',
    'rejected',
    'declined',
    'لغو',
    'لغو شده',
    'لغو شد',
    'رد شده',
  ];

  return cancelledKeywords.some((keyword) => value.includes(keyword));
};

const parseBooleanStatus = (val: unknown, defaultVal = true): boolean => {
  if (val === undefined || val === null) return defaultVal;
  if (typeof val === 'boolean') return val;
  if (typeof val === 'number') return val === 1;

  const str = String(val).trim().toLowerCase();

  if (['false', '0', 'no', 'off', 'closed', 'بسته'].includes(str)) {
    return false;
  }

  if (['true', '1', 'yes', 'on', 'open', 'باز'].includes(str)) {
    return true;
  }

  return defaultVal;
};

const isMenuItemAvailable = (item: MenuItem): boolean => {
  const candidate =
    item.available !== undefined
      ? item.available
      : item.is_available !== undefined
        ? item.is_available
        : item.status !== undefined
          ? item.status
          : true;

  if (candidate === null || candidate === undefined) return true;
  if (typeof candidate === 'boolean') return candidate;
  if (typeof candidate === 'number') return candidate === 1;

  const str = String(candidate).trim().toLowerCase();

  if (
    [
      '0',
      'false',
      'ناموجود',
      'خیر',
      'unavailable',
      'out_of_stock',
      'disable',
      'disabled',
      'عدم موجودی',
    ].includes(str)
  ) {
    return false;
  }

  if (
    [
      '1',
      'true',
      'موجود',
      'بله',
      'available',
      'in_stock',
      'active',
    ].includes(str)
  ) {
    return true;
  }

  return true;
};

export default function OrderPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['همه']);
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [cart, setCart] = useState<Record<string | number, CartItem>>({});
  const [isCartRestored, setIsCartRestored] = useState(false);
  const [orderType, setOrderType] = useState<'delivery' | 'dine_in'>('delivery');

  // وضعیت تعطیلی شعبه
  const [isBranchOpen, setIsBranchOpen] = useState<boolean>(true);
  const [branchClosedReason, setBranchClosedReason] = useState<string>(
    'رستوران در حال حاضر سفارش نمی‌پذیرد'
  );

  // اطلاعات مشتری و نشانی
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedAddress, setSelectedAddress] =
    useState<SelectedAddress | null>(null);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [notes, setNotes] = useState('');

  // وضعیت‌های بارگذاری
  const [isLoadingMenu, setIsLoadingMenu] = useState(true);
  const [menuError, setMenuError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // وضعیت پیگیری سفارش
  const [orderSuccessId, setOrderSuccessId] = useState<
    string | number | null
  >(null);
  const [earnedPoints, setEarnedPoints] = useState<number>(0);
  const [hasRestoredOrder, setHasRestoredOrder] = useState(false);
  const [liveStatus, setLiveStatus] = useState('pending');

  // دریافت منو و وضعیت شعبه از Flask
  const fetchMenu = useCallback(async () => {
    setIsLoadingMenu(true);
    setMenuError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/menu`, {
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error('خطا در دریافت لیست غذاها از سیستم مرکزی');
      }

      const data = await response.json();
      const items: MenuItem[] = Array.isArray(data.items) ? data.items : [];

      setMenuItems(items);

      if (data.is_open !== undefined || data.branch_open !== undefined) {
        const openVal =
          data.is_open !== undefined ? data.is_open : data.branch_open;

        setIsBranchOpen(parseBooleanStatus(openVal, true));
      }

      if (data.closed_reason) {
        setBranchClosedReason(data.closed_reason);
      }

      const receivedCategories = Array.isArray(data.categories)
        ? data.categories
            .map((category: string | { label?: string }) =>
              typeof category === 'string' ? category : category.label
            )
            .filter(Boolean)
        : [];

      setCategories([
        'همه',
        ...receivedCategories.filter((category: string) => category !== 'همه'),
      ]);
    } catch (error) {
      setMenuError(
        error instanceof Error
          ? error.message
          : 'دریافت منو با خطا مواجه شد'
      );
    } finally {
      setIsLoadingMenu(false);
    }
  }, []);

  useEffect(() => {
    void fetchMenu();
  }, [fetchMenu]);

  // بازیابی اطلاعات از localStorage (جلوگیری از خطای Hydration)
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('zeytoon-cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }

      const savedOrderId = localStorage.getItem('zeytoon-active-order-id');
      if (savedOrderId) {
        setOrderSuccessId(savedOrderId);
      }
    } catch (error) {
      console.error('خطا در خواندن داده‌ها از localStorage:', error);
    } finally {
      setIsCartRestored(true);
      setHasRestoredOrder(true);
    }
  }, []);

  // ذخیره خودکار سبد خرید در localStorage
  useEffect(() => {
    if (!isCartRestored) return;
    try {
      localStorage.setItem('zeytoon-cart', JSON.stringify(cart));
    } catch (error) {
      console.error('خطا در ذخیره سبد خرید:', error);
    }
  }, [cart, isCartRestored]);

  useEffect(() => {
    if (!orderSuccessId) return;

    let isMounted = true;

    const checkStatus = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/order-status/${orderSuccessId}`,
          { cache: 'no-store' }
        );

        if (!response.ok) return;

        const statusData = await response.json();
        const incomingStatus =
          statusData.status ??
          statusData.order?.status ??
          statusData.order_status ??
          statusData.order?.order_status;

        if (incomingStatus && isMounted) {
          setLiveStatus(String(incomingStatus));
        }
      } catch (error) {
        console.error('خطا در دریافت وضعیت سفارش:', error);
      }
    };

    void checkStatus();

    const intervalId = window.setInterval(() => {
      void checkStatus();
    }, 4500);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, [orderSuccessId]);

  const addToCart = (item: MenuItem) => {
    if (!isBranchOpen) {
      alert('رستوران در حال حاضر تعطیل است و سفارش نمی‌پذیرد.');
      return;
    }

    if (!isMenuItemAvailable(item)) {
      alert(`متأسفانه «${item.title}» در حال حاضر ناموجود است.`);
      return;
    }

    setCart((previous) => {
      const existing = previous[item.id];

      return {
        ...previous,
        [item.id]: {
          id: item.id,
          title: item.title,
          price: Number(item.price),
          points: Number(item.points || 0),
          count: existing ? existing.count + 1 : 1,
        },
      };
    });
  };

  const removeFromCart = (id: string | number) => {
    setCart((previous) => {
      const existing = previous[id];

      if (!existing) return previous;

      if (existing.count <= 1) {
        const next = { ...previous };
        delete next[id];
        return next;
      }

      return {
        ...previous,
        [id]: { ...existing, count: existing.count - 1 },
      };
    });
  };

  const clearCart = () => {
    setCart({});
    try {
      localStorage.removeItem('zeytoon-cart');
    } catch (e) {
      console.error(e);
    }
  };

  const cartList = useMemo(() => Object.values(cart), [cart]);

  const totalItemsCount = useMemo(
    () => cartList.reduce((total, item) => total + item.count, 0),
    [cartList]
  );

  const subtotal = useMemo(
    () => cartList.reduce((total, item) => total + item.price * item.count, 0),
    [cartList]
  );

  const totalCartPoints = useMemo(
    () =>
      cartList.reduce(
        (total, item) => total + item.points * item.count,
        0
      ),
    [cartList]
  );

  const deliveryFee =
    orderType === 'delivery' && totalItemsCount > 0 ? 35000 : 0;

  const finalPayableAmount = subtotal + deliveryFee;

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'همه') return menuItems;

    return menuItems.filter((item) => item.category === selectedCategory);
  }, [menuItems, selectedCategory]);

  const handleSubmitOrder = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!isBranchOpen) {
      alert('رستوران در حال حاضر تعطیل است و سفارش نمی‌پذیرد.');
      return;
    }

    if (totalItemsCount === 0) {
      alert('سبد خرید شما خالی است.');
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      alert('لطفاً نام و شماره همراه خود را وارد کنید.');
      return;
    }

    if (orderType === 'delivery' && !selectedAddress) {
      alert('لطفاً نشانی تحویل سفارش را از روی نقشه انتخاب کنید.');
      return;
    }

    setIsProcessing(true);

    try {
      const addressText =
        orderType === 'delivery' && selectedAddress
          ? `${selectedAddress.address}، ${selectedAddress.details}`
          : 'سرو حضوری در سالن رستوران';

      const payload = {
        customer_name: customerName.trim(),
        customer_phone:
          orderType === 'delivery' && selectedAddress?.phone
            ? selectedAddress.phone
            : customerPhone.trim(),
        address: addressText,
        order_type: orderType,
        notes,
        items: cartList.map((item) => ({
          product_id: item.id,
          product_name: item.title,
          qty: item.count,
          unit_price: item.price,
          points: item.points,
        })),
      };

      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const responseData = await response.json();

      if (!response.ok || !responseData.ok) {
        throw new Error(responseData.error || 'ثبت سفارش انجام نشد.');
      }

      const newOrderId = responseData.order_id;

      localStorage.setItem('zeytoon-active-order-id', String(newOrderId));
      localStorage.removeItem('zeytoon-cart');

      setEarnedPoints(responseData.earned_points || totalCartPoints);
      setOrderSuccessId(newOrderId);
      setLiveStatus(responseData.status || 'pending');
      setCart({});
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'ارتباط با سرور برقرار نشد.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResetOrder = () => {
    try {
      localStorage.removeItem('zeytoon-active-order-id');
      localStorage.removeItem('zeytoon-cart');
    } catch (error) {
      console.error('خطا در پاک‌کردن اطلاعات:', error);
    }

    setOrderSuccessId(null);
    setCart({});
    setEarnedPoints(0);
    setLiveStatus('pending');
    setSelectedAddress(null);
    void fetchMenu();
  };

  const isCancelled = isCancelledStatus(liveStatus);
  const activeStepIndex = getOrderStepIndex(liveStatus);

  return (
    <main
      dir="rtl"
      className={`relative min-h-screen overflow-x-hidden bg-[#09120a] text-[#f4efe6] antialiased selection:bg-[#dfb755] selection:text-black ${vazir.className}`}
    >
      <Header />

      {/* هاله‌های نوری پس‌زمینه */}
      <div className="pointer-events-none absolute right-1/4 top-0 h-[32rem] w-[32rem] rounded-full bg-[#dfb755]/[0.06] blur-[160px]" />
      <div className="pointer-events-none absolute left-10 top-64 h-[38rem] w-[38rem] rounded-full bg-[#16301a]/35 blur-[180px]" />

      {/* سربرگ */}
      <section className="relative border-b border-[#dfb755]/15 pb-14 pt-36">
        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#dfb755]/25 bg-[#dfb755]/10 px-4 py-1.5 text-xs uppercase tracking-widest text-[#dfb755] shadow-[0_0_20px_rgba(223,183,85,0.08)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>ZEYTOON CLASSIC CUISINE</span>
          </div>

          <h1 className="text-3xl font-light leading-tight tracking-wide text-[#dfb755] drop-shadow-[0_2px_12px_rgba(223,183,85,0.15)] sm:text-5xl lg:text-6xl">
            سفارش آنلاین و تشریفات
          </h1>

          <div className="mx-auto my-4 h-px w-20 bg-gradient-to-r from-transparent via-[#dfb755]/80 to-transparent" />

          <p className="mx-auto max-w-xl text-sm font-light leading-relaxed text-gray-400 sm:text-base">
            مجموعه‌ای از اصیل‌ترین طعم‌های سنتی و کباب‌های دست‌چین تبریز، طبخ
            روز با نظارت استادانه
          </p>

          {/* بنر تعطیلی شعبه */}
          {!isBranchOpen && (
            <div className="mx-auto mt-6 max-w-xl animate-pulse rounded-2xl border border-red-500/40 bg-red-500/15 p-4 text-center text-red-200 shadow-[0_0_30px_rgba(239,68,68,0.2)] backdrop-blur-md">
              <div className="flex items-center justify-center gap-2 font-bold text-red-300">
                <Store className="h-5 w-5" />
                <span>رستوران در حال حاضر سفارش نمی‌پذیرد</span>
              </div>

              <p className="mt-1 text-xs text-red-200/80">
                {branchClosedReason}
              </p>
            </div>
          )}
        </div>
      </section>

      {!hasRestoredOrder ? (
        <div className="flex flex-col items-center justify-center gap-3 py-32 text-sm text-gray-400">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#dfb755]/20 border-t-[#dfb755]" />
          <span>در حال بازیابی وضعیت سفارش...</span>
        </div>
      ) : orderSuccessId ? (
        <section
          className="relative z-10 mx-auto max-w-3xl px-4 py-16 sm:py-20"
          dir="rtl"
        >
          {/* بخش وضعیت سفارش ثبت‌شده */}
          {isCancelled ? (
            <div className="relative animate-in overflow-hidden rounded-[2.2rem] border border-red-500/30 bg-[radial-gradient(ellipse_at_top,rgba(239,68,68,0.12),transparent_60%),linear-gradient(160deg,rgba(32,14,14,0.96),rgba(14,8,8,0.98))] p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.65)] duration-300 sm:p-14">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-red-500/10 blur-[80px]" />

              <div className="relative z-10 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-red-400 shadow-[0_0_35px_rgba(239,68,68,0.18)]">
                <XCircle className="h-10 w-10 stroke-[1.5] drop-shadow-[0_0_12px_rgba(239,68,68,0.4)]" />
              </div>

              <span className="relative z-10 text-xs uppercase tracking-widest text-red-400">
                وضعیت سفارش
              </span>

              <h2 className="relative z-10 mt-2 text-2xl font-bold text-white sm:text-3xl">
                {CANCELLED_MESSAGE}
              </h2>

              <p className="relative z-10 mx-auto mt-4 max-w-md text-xs leading-relaxed text-gray-400 sm:text-sm">
                سفارش شما در سیستم ثبت شده بود اما به صلاحدید مجموعه لغو گردید.
              </p>

              <button
                type="button"
                onClick={handleResetOrder}
                className="relative z-10 mt-10 cursor-pointer rounded-full bg-gradient-to-b from-[#f0d68f] via-[#dfb755] to-[#bd9135] px-9 py-4 text-xs font-bold tracking-wide text-[#171208] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_35px_rgba(223,183,85,0.35)] active:translate-y-0 sm:text-sm"
              >
                ثبت سفارش جدید
              </button>
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-[2.2rem] border border-[#dfb755]/35 bg-[radial-gradient(ellipse_at_top,rgba(223,183,85,0.14),transparent_60%),linear-gradient(160deg,rgba(18,32,20,0.96),rgba(8,16,10,0.98))] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.6)] sm:p-14">
              <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#dfb755]/12 blur-[90px]" />

              <div className="relative z-10 mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#dfb755]/45 bg-[#dfb755]/10 text-[#dfb755] shadow-[0_0_45px_rgba(223,183,85,0.2)]">
                <CheckCircle2 className="h-10 w-10 stroke-[1.5] drop-shadow-[0_0_14px_rgba(223,183,85,0.5)]" />
              </div>

              <span className="relative z-10 text-xs uppercase tracking-widest text-[#dfb755]">
                سفارش تأیید شد
              </span>

              <h2 className="relative z-10 mt-1 text-2xl font-bold text-white sm:text-3xl">
                از انتخاب شما سپاسگزاریم
              </h2>

              <p className="relative z-10 mx-auto mt-3 max-w-md text-xs font-light leading-relaxed text-gray-400 sm:text-sm">
                سفارش شما با موفقیت ثبت گردید و در حال آماده‌سازی می‌باشد.
              </p>

              {/* Timeline پیگیری سفارش */}
              <div className="relative z-10 mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-black/20 p-4 text-right sm:p-6">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    پیگیری وضعیت سفارش
                  </h3>

                  <span className="rounded-full border border-[#dfb755]/30 bg-[#dfb755]/10 px-3 py-1 text-xs text-[#dfb755]">
                    {ORDER_STEPS[activeStepIndex].label}
                  </span>
                </div>

                <div
                  className="flex flex-col sm:flex-row sm:items-start"
                  dir="rtl"
                >
                  {ORDER_STEPS.map((step, index) => {
                    const isComplete = index < activeStepIndex;
                    const isCurrent = index === activeStepIndex;
                    const StepIcon = isComplete ? CheckCircle2 : step.icon;

                    return (
                      <div
                        key={step.id}
                        className="flex flex-col sm:flex-1 sm:flex-row sm:items-start"
                      >
                        <div
                          aria-current={isCurrent ? 'step' : undefined}
                          className="flex items-start gap-3 sm:flex-1 sm:flex-col sm:items-center sm:gap-2 sm:text-center"
                        >
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isComplete
                                ? 'border-[#dfb755] bg-[#dfb755] text-black'
                                : isCurrent
                                  ? 'border-[#dfb755] bg-[#dfb755]/15 text-[#dfb755] ring-4 ring-[#dfb755]/10'
                                  : 'border-white/10 bg-white/5 text-gray-500'
                            }`}
                          >
                            <StepIcon className="h-5 w-5" />
                          </span>

                          <span className="pb-1 sm:pb-0">
                            <span
                              className={`block text-xs font-bold sm:min-h-8 ${
                                isComplete || isCurrent
                                  ? 'text-[#dfb755]'
                                  : 'text-gray-500'
                              }`}
                            >
                              {step.label}
                            </span>

                            <span className="mt-1 block text-[10px] leading-5 text-gray-500">
                              {step.desc}
                            </span>
                          </span>
                        </div>

                        {index < ORDER_STEPS.length - 1 && (
                          <span
                            aria-hidden="true"
                            className={`mr-5 h-6 w-px sm:mr-0 sm:mt-5 sm:h-0.5 sm:w-8 sm:shrink-0 ${
                              isComplete ? 'bg-[#dfb755]' : 'bg-white/10'
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {earnedPoints > 0 && (
                <div className="relative z-10 mx-auto mt-6 inline-flex items-center gap-2 rounded-2xl border border-[#dfb755]/40 bg-[#dfb755]/10 px-5 py-2.5 text-xs text-[#dfb755]">
                  <Coins className="h-4 w-4" />
                  <span>
                    تبریک!{' '}
                    <strong>
                      {earnedPoints.toLocaleString('fa-IR')} امتیاز
                    </strong>{' '}
                    به باشگاه مشتریان شما اضافه شد.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleResetOrder}
                className="relative z-10 mt-12 cursor-pointer rounded-full bg-gradient-to-b from-[#f0d68f] via-[#dfb755] to-[#bd9135] px-9 py-4 text-xs font-bold tracking-wide text-[#171208] transition-all duration-300 hover:-translate-y-0.5"
              >
                ثبت سفارش جدید
              </button>
            </div>
          )}
        </section>
      ) : (
        <section
          className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
          dir="rtl"
        >
          {/* دسته‌بندی منو */}
          <div className="scrollbar-none flex items-center gap-2.5 overflow-x-auto border-b border-white/5 pb-4">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? 'border-[#dfb755] bg-[#dfb755] font-bold text-black shadow-[0_0_20px_rgba(223,183,85,0.3)]'
                      : 'border-white/10 bg-[#101c12]/60 text-gray-400 backdrop-blur-sm hover:border-[#dfb755]/40 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* منو */}
            <div className="lg:col-span-8">
              {isLoadingMenu ? (
                <div className="flex flex-col items-center justify-center gap-4 py-28 text-gray-400">
                  <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#dfb755]/20 border-t-[#dfb755]" />
                  <p className="text-xs font-light tracking-wider">
                    در حال آماده‌سازی منوی زیتون...
                  </p>
                </div>
              ) : menuError ? (
                <div className="rounded-3xl border border-red-500/20 bg-[#1a0f0f] p-8 text-center text-red-200">
                  <AlertCircle className="mx-auto mb-3 h-8 w-8 text-red-400" />
                  <p className="text-sm font-medium">{menuError}</p>

                  <button
                    type="button"
                    onClick={() => void fetchMenu()}
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-xs text-white transition hover:bg-red-500/20"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    تلاش مجدد
                  </button>
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-[#101b12]/80 p-10 text-center text-sm text-gray-400">
                  در این دسته‌بندی غذایی ثبت نشده است.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {filteredItems.map((item) => {
                    const isAvailable =
                      isBranchOpen && isMenuItemAvailable(item);
                    const countInCart = cart[item.id]?.count || 0;

                    return (
                      <div
                        key={item.id}
                        className={`group relative flex flex-col justify-between rounded-2xl border p-5 backdrop-blur-md transition-all duration-300 ${
                          !isAvailable
                            ? 'border-white/5 bg-[#101b12]/40 opacity-60 grayscale-[40%]'
                            : countInCart > 0
                              ? 'border-[#dfb755]/50 bg-gradient-to-b from-[#162719] to-[#0f1a11] shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                              : 'border-white/5 bg-[#101b12]/80 hover:border-[#dfb755]/30 hover:bg-[#132216]'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <h3
                                className={`text-base font-bold transition-colors duration-200 ${
                                  !isAvailable
                                    ? 'text-gray-400'
                                    : 'text-white group-hover:text-[#dfb755]'
                                }`}
                              >
                                {item.title}
                              </h3>

                              {!isAvailable && (
                                <span className="rounded-md border border-red-500/30 bg-red-500/15 px-2 py-0.5 text-[10px] font-bold text-red-400">
                                  {!isBranchOpen ? 'تعطیل' : 'ناموجود'}
                                </span>
                              )}
                            </div>

                            <span className="shrink-0 rounded-full border border-white/5 bg-white/5 px-2.5 py-0.5 text-[11px] font-light text-gray-400">
                              {item.category}
                            </span>
                          </div>

                          <p className="mt-2 line-clamp-2 min-h-[2rem] text-xs font-light leading-relaxed text-gray-400">
                            {item.description ||
                              'طبخ روزانه با گوشت تازه و برنج درجه یک ایرانی'}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                          <div>
                            <span
                              className={`text-base font-bold sm:text-lg ${
                                !isAvailable
                                  ? 'text-gray-500'
                                  : 'text-[#dfb755]'
                              }`}
                            >
                              {Number(item.price).toLocaleString('fa-IR')}
                            </span>

                            <span className="mr-1.5 text-[11px] font-light text-gray-500">
                              تومان
                            </span>
                          </div>

                          {!isAvailable ? (
                            <button
                              type="button"
                              disabled
                              className="cursor-not-allowed rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-400/80"
                            >
                              {!isBranchOpen ? 'شعبه بسته است' : 'ناموجود'}
                            </button>
                          ) : countInCart > 0 ? (
                            <div className="flex items-center gap-2 rounded-xl border border-[#dfb755]/40 bg-black/50 p-1 shadow-inner">
                              <button
                                type="button"
                                onClick={() => addToCart(item)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#dfb755] text-black shadow transition hover:bg-[#eed188]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>

                              <span className="min-w-[1.2rem] px-2 text-center text-sm font-bold text-[#dfb755]">
                                {countInCart}
                              </span>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addToCart(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 shadow-sm transition duration-200 hover:border-[#dfb755] hover:bg-[#dfb755] hover:text-black"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              افزودن
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* فاکتور و فرم سفارش */}
            <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-4">
              <div className="rounded-3xl border border-[#dfb755]/20 bg-gradient-to-b from-[#122014]/95 to-[#0b140d]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dfb755]/30 bg-[#dfb755]/10 text-[#dfb755]">
                      <ShoppingBag className="h-4 w-4" />
                    </div>

                    <h2 className="text-base font-bold text-[#dfb755]">
                      فاکتور سفارش
                    </h2>
                  </div>

                  {totalItemsCount > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-[11px] text-gray-500 transition hover:text-red-400"
                    >
                      پاک کردن
                    </button>
                  )}
                </div>

                <form onSubmit={handleSubmitOrder} className="mt-5 space-y-3">
                  {!isBranchOpen && (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-xs font-medium text-red-300">
                      شعبه در حال حاضر سفارش نمی‌پذیرد.
                    </div>
                  )}

                  {/* نوع سفارش */}
                  <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl border border-white/5 bg-black/40 p-1">
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium transition-all ${
                        orderType === 'delivery'
                          ? 'bg-[#dfb755] font-bold text-black shadow'
                          : 'text-gray-400'
                      }`}
                    >
                      <Bike className="h-4 w-4" />
                      ارسال
                    </button>

                    <button
                      type="button"
                      onClick={() => setOrderType('dine_in')}
                      className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium transition-all ${
                        orderType === 'dine_in'
                          ? 'bg-[#dfb755] font-bold text-black shadow'
                          : 'text-gray-400'
                      }`}
                    >
                      <UtensilsCrossed className="h-4 w-4" />
                      سالن
                    </button>
                  </div>

                  {/* نام مشتری */}
                  <div className="relative">
                    <User className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="نام تحویل‌گیرنده *"
                      value={customerName}
                      onChange={(event) =>
                        setCustomerName(event.target.value)
                      }
                      required
                      className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-3 pr-10 text-xs text-white outline-none transition focus:border-[#dfb755]"
                    />
                  </div>

                  {/* شماره تماس */}
                  <div className="relative">
                    <Phone className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-500" />
                    <input
                      type="tel"
                      placeholder="شماره تماس *"
                      value={customerPhone}
                      onChange={(event) =>
                        setCustomerPhone(event.target.value)
                      }
                      required
                      className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-3 pr-10 text-xs text-white outline-none transition focus:border-[#dfb755]"
                    />
                  </div>

                  {/* انتخاب نشانی روی نقشه */}
                  {orderType === 'delivery' && (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setIsAddressModalOpen(true)}
                        className="flex w-full items-start gap-3 rounded-xl border border-white/10 bg-black/40 p-3 text-right transition hover:border-[#dfb755]/60"
                      >
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#dfb755]" />

                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-medium text-white">
                            {selectedAddress
                              ? 'تغییر نشانی تحویل'
                              : 'انتخاب نشانی تحویل *'}
                          </span>

                          <span className="mt-1 block text-[11px] leading-6 text-gray-400">
                            {selectedAddress
                              ? `${selectedAddress.address}، ${selectedAddress.details}`
                              : 'برای انتخاب محل تحویل، لمس کنید'}
                          </span>
                        </span>
                      </button>
                    </div>
                  )}

                  {/* خلاصه مالی */}
                  <div className="space-y-2 border-t border-white/10 pt-3 text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>جمع محصولات:</span>
                      <span>{subtotal.toLocaleString('fa-IR')} تومان</span>
                    </div>

                    {orderType === 'delivery' && totalItemsCount > 0 && (
                      <div className="flex justify-between text-gray-400">
                        <span>هزینه ارسال:</span>
                        <span>
                          {deliveryFee.toLocaleString('fa-IR')} تومان
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between pt-1 text-sm font-bold">
                      <span className="text-white">مبلغ نهایی:</span>
                      <span className="text-[#dfb755]">
                        {finalPayableAmount.toLocaleString('fa-IR')} تومان
                      </span>
                    </div>
                  </div>

                  {/* ثبت سفارش */}
                  <button
                    type="submit"
                    disabled={
                      isProcessing || totalItemsCount === 0 || !isBranchOpen
                    }
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#dfb755] to-[#eed188] py-4 text-xs font-bold text-black shadow-xl transition-all hover:shadow-[0_0_20px_rgba(223,183,85,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                    {isProcessing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CreditCard className="h-4 w-4" />
                    )}

                    <span>
                      {!isBranchOpen
                        ? 'رستوران سفارش نمی‌پذیرد'
                        : isProcessing
                          ? 'در حال ثبت سفارش...'
                          : 'ثبت نهایی و ارسال'}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />

      <AddressModal
        open={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSubmit={async (addressData) => {
          setSelectedAddress(addressData);

          if (addressData.phone) {
            setCustomerPhone(addressData.phone);
          }

          setIsAddressModalOpen(false);
        }}
      />
    </main>
  );
}
