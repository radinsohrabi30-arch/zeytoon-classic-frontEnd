'use client';

import { FormEvent, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  Search,
  LocateFixed,
  X,
  ArrowRight,
  Check,
  LoaderCircle,
  Plus,
  Trash2,
} from 'lucide-react';

export type AddressData = {
  id?: string;
  address: string;
  details: string;
  title: string;
  phone: string;
  latitude: number;
  longitude: number;
};

type AddressModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (address: AddressData) => void | Promise<void>;
  savedAddresses?: AddressData[];
  onDeleteAddress?: (id: string) => void;
};

const MapPicker = dynamic(() => import('./MapPicker'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-[#dfb755]">
      در حال بارگذاری نقشه…
    </div>
  ),
});

export default function AddressModal({
  open,
  onClose,
  onSubmit,
  savedAddresses = [],
  onDeleteAddress,
}: AddressModalProps) {
  const [step, setStep] = useState<'list' | 'map' | 'form'>('list');
  const [query, setQuery] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');

  const [address, setAddress] = useState('');
  const [details, setDetails] = useState('');
  const [title, setTitle] = useState('خانه');
  const [phone, setPhone] = useState('');
  const [position, setPosition] = useState<[number, number]>([38.08, 46.29]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      setStep('list');
      setError('');
    }
  }, [open]);

  if (!open) return null;

  const searchPlace = async () => {
    const value = query.trim();
    if (!value) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(value)}`
      );
      if (!response.ok) throw new Error('جست‌وجوی مکان انجام نشد.');

      const results = await response.json();
      if (!results.length) {
        setError('مکانی با این عبارت پیدا نشد.');
        return;
      }

      const result = results[0];
      setPosition([Number(result.lat), Number(result.lon)]);
      setAddress(result.display_name || value);
    } catch {
      setError('در جست‌وجوی مکان مشکلی پیش آمد. دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('مرورگر شما از موقعیت‌یابی پشتیبانی نمی‌کند.');
      return;
    }

    setLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const nextPosition: [number, number] = [coords.latitude, coords.longitude];
        setPosition(nextPosition);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}&accept-language=fa`
          );
          const result = await response.json();
          setAddress(result.display_name || 'موقعیت انتخاب‌شده روی نقشه');
        } catch {
          setAddress('موقعیت انتخاب‌شده روی نقشه');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        setError('دریافت موقعیت ممکن نشد؛ اجازه دسترسی به موقعیت را بررسی کنید.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleConfirmMapPosition = async () => {
    setError('');

    if (!address.trim()) {
      setLoading(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${position[0]}&lon=${position[1]}&accept-language=fa`
        );
        if (response.ok) {
          const result = await response.json();
          setAddress(result.display_name || `موقعیت جغرافیایی (${position[0].toFixed(4)}, ${position[1].toFixed(4)})`);
        } else {
          setAddress(`موقعیت ثبت‌شده (${position[0].toFixed(4)}, ${position[1].toFixed(4)})`);
        }
      } catch {
        setAddress(`موقعیت ثبت‌شده (${position[0].toFixed(4)}, ${position[1].toFixed(4)})`);
      } finally {
        setLoading(false);
      }
    }

    setStep('form');
  };

  const handleSelectExisting = (item: AddressData) => {
    setSelectedAddressId(item.id || '');
    onSubmit(item);
    onClose();
  };

  const submitNewAddress = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const finalAddress =
      address.trim() || `موقعیت انتخاب‌شده روی نقشه (${position[0].toFixed(4)}, ${position[1].toFixed(4)})`;

    if (!title.trim()) {
      setError('عنوان آدرس را وارد کنید.');
      return;
    }

    if (!details.trim()) {
      setError('جزئیات آدرس (پلاک، واحد) را وارد کنید.');
      return;
    }

    if (!/^09\d{9}$/.test(phone.trim())) {
      setError('شماره موبایل را به شکل ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        id: Date.now().toString(),
        address: finalAddress,
        details: details.trim(),
        title: title.trim(),
        phone: phone.trim(),
        latitude: position[0],
        longitude: position[1],
      });
      onClose();
    } catch {
      setError('ثبت آدرس انجام نشد. دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  const filteredAddresses = savedAddresses.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.address.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-md sm:items-center sm:p-5 font-['Vazirmatn']"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="address-modal-title"
    >
      <section className="flex max-h-[95dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-[#3d5a2b] bg-[#0d180e] text-[#f5f0df] shadow-2xl sm:rounded-3xl">
        {/* هدر مدال */}
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#122014]">
          <div className="flex items-center gap-3">
            {step === 'list' ? (
              <button
                type="button"
                onClick={() => {
                  setAddress('');
                  setDetails('');
                  setStep('map');
                }}
                className="flex items-center gap-1.5 rounded-xl bg-[#dfb755] px-4 py-2 text-xs font-bold text-[#0d180e] transition hover:bg-[#edca72]"
              >
                <Plus size={16} />
                آدرس جدید
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep('list')}
                className="text-xs text-[#dfb755] hover:underline flex items-center gap-1 font-medium"
              >
                <ArrowRight size={15} />
                بازگشت به آدرس‌ها
              </button>
            )}
          </div>

          <h2 id="address-modal-title" className="text-sm font-bold text-[#dfb755]">
            {step === 'list' && 'انتخاب آدرس تحویل'}
            {step === 'map' && 'تعیین موقعیت روی نقشه'}
            {step === 'form' && 'جزئیات نشانی'}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="rounded-xl p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </header>

        {/* مرحله ۱: لیست آدرس‌های ذخیره‌شده */}
        {step === 'list' && (
          <div className="flex flex-col flex-1 overflow-y-auto p-6 space-y-4">
            {savedAddresses.length > 0 && (
              <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/25 px-3">
                <Search size={18} className="shrink-0 text-[#dfb755]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجوی در آدرس‌ها..."
                  className="w-full bg-transparent py-3 text-xs outline-none placeholder:text-white/40"
                />
              </div>
            )}

            <div className="space-y-3 pt-1">
              {filteredAddresses.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-3">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl border border-[#dfb755]/30 bg-[#dfb755]/10 text-[#dfb755]">
                    <MapPin size={28} />
                  </div>
                  <p className="text-sm font-medium text-white/80">هنوز آدرسی ثبت نکرده‌اید</p>
                  <p className="text-xs text-white/45 max-w-xs">
                    برای ثبت سفارش، روی دکمه «آدرس جدید» کلیک کنید و موقعیت خود را مشخص نمایید.
                  </p>
                </div>
              ) : (
                filteredAddresses.map((item) => {
                  const isSelected = selectedAddressId === item.id;
                  return (
                    <div
                      key={item.id || item.address}
                      onClick={() => handleSelectExisting(item)}
                      className={`group relative flex items-start justify-between p-4 rounded-2xl border transition cursor-pointer bg-[#142217]/90 ${
                        isSelected
                          ? 'border-[#dfb755] shadow-lg shadow-[#dfb755]/5'
                          : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <div className="mt-0.5 shrink-0">
                          <input
                            type="radio"
                            name="savedAddress"
                            checked={isSelected}
                            onChange={() => handleSelectExisting(item)}
                            className="h-4 w-4 accent-[#dfb755] cursor-pointer"
                          />
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <h4 className="font-bold text-white text-sm">{item.title}</h4>
                          <p className="text-xs text-white/70 leading-6">
                            {item.address} {item.details ? `(${item.details})` : ''}
                          </p>
                        </div>
                      </div>

                      {onDeleteAddress && item.id && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteAddress(item.id!);
                          }}
                          className="p-2 text-white/30 hover:text-red-400 transition rounded-lg mr-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* مرحله ۲: نقشه تعاملی */}
        {step === 'map' && (
          <>
            <div className="flex gap-2 p-4">
              <div className="flex flex-1 items-center gap-2 rounded-2xl border border-white/15 bg-black/25 px-3">
                <Search size={18} className="shrink-0 text-[#dfb755]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void searchPlace();
                    }
                  }}
                  placeholder="جستجوی مکان یا محله"
                  className="w-full bg-transparent py-3 text-xs outline-none placeholder:text-white/40"
                />
                <button
                  type="button"
                  onClick={() => void searchPlace()}
                  disabled={loading}
                  className="shrink-0 rounded-lg px-2 py-1 text-xs text-[#dfb755] disabled:opacity-50"
                >
                  جستجو
                </button>
              </div>

              <button
                type="button"
                onClick={useCurrentLocation}
                title="موقعیت من"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#dfb755]/40 bg-[#dfb755]/10 text-[#dfb755] hover:bg-[#dfb755]/20"
              >
                <LocateFixed size={20} />
              </button>
            </div>

            <div className="relative h-[38dvh] min-h-[250px] overflow-hidden sm:h-[350px]">
              <MapPicker
                latitude={position[0]}
                longitude={position[1]}
                onLocationChange={(lat, lng) => {
                  setPosition([lat, lng]);
                  setAddress('');
                }}
              />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 rounded-xl border border-white/10 bg-[#0d180e]/90 px-3 py-2 text-xs text-white/80 backdrop-blur">
                <MapPin className="ml-1 inline text-[#dfb755]" size={15} />
                نشانگر را روی نقطه دقیق تحویل تنظیم کنید.
              </div>
            </div>

            <div className="space-y-3 p-4">
              {address && (
                <p className="line-clamp-2 text-xs text-white/70">
                  <span className="text-[#dfb755]">نشانی تقریبی: </span>
                  {address}
                </p>
              )}
              {error && <p className="text-xs text-red-300">{error}</p>}

              <button
                type="button"
                disabled={loading}
                onClick={handleConfirmMapPosition}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#dfb755] px-4 py-3 font-bold text-[#17200f] text-xs transition hover:bg-[#edca72] disabled:opacity-60"
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" size={16} />
                ) : (
                  <>
                    تأیید موقعیت و ادامه
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </>
        )}

        {/* مرحله ۳: فرم جزئیات پلاک و عنوان دستی */}
        {step === 'form' && (
          <form onSubmit={submitNewAddress} className="space-y-4 overflow-y-auto p-5">
            <div className="rounded-2xl border border-[#dfb755]/25 bg-[#142217] p-4">
              <p className="mb-1 text-xs text-white/50">نشانی انتخاب‌شده روی نقشه</p>
              <p className="text-xs leading-6">{address || 'موقعیت انتخاب‌شده روی نقشه'}</p>
              <button
                type="button"
                onClick={() => setStep('map')}
                className="mt-2 text-xs text-[#dfb755] underline underline-offset-4"
              >
                تغییر موقعیت از روی نقشه
              </button>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs text-white/75">
                عنوان آدرس <span className="text-[#dfb755]">*</span>
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: خانه، محل کار، منزل مادر و..."
                className="w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-xs outline-none transition placeholder:text-white/35 focus:border-[#dfb755]"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs text-white/75">
                جزئیات آدرس (پلاک، واحد، طبقه) <span className="text-[#dfb755]">*</span>
              </span>
              <input
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="مثال: پلاک ۳، واحد ۴"
                className="w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-xs outline-none transition placeholder:text-white/35 focus:border-[#dfb755]"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs text-white/75">
                شماره تماس تحویل‌گیرنده <span className="text-[#dfb755]">*</span>
              </span>
              <input
                dir="ltr"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09123456789"
                className="w-full rounded-xl border border-white/15 bg-black/25 px-4 py-3 text-left text-xs outline-none transition placeholder:text-white/35 focus:border-[#dfb755]"
              />
            </label>

            {error && <p className="text-xs text-red-300">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep('map')}
                className="flex-1 rounded-xl border border-white/15 px-4 py-3 text-xs text-white/80 hover:bg-white/5"
              >
                بازگشت
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-[#dfb755] px-4 py-3 font-bold text-[#17200f] text-xs transition hover:bg-[#edca72] disabled:opacity-60"
              >
                {loading ? <LoaderCircle className="animate-spin" size={16} /> : <Check size={16} />}
                ثبت و انتخاب آدرس
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
