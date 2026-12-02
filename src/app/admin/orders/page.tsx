'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface OrderItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  trackingCode: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  estimatedDeliveryTime: string | null;
  customer: {
    name: string;
    phone: string;
    address: string;
    note: string;
  };
  items: OrderItem[];
  itemsTotal: number;
  deliveryFee: number;
  finalPayableAmount: number;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [deliveryTimes, setDeliveryTimes] = useState<{ [key: string]: string }>({});

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders || []);
      }
    } catch (err) {
      console.error('خطا در دریافت سفارش‌ها:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // به‌روزرسانی خودکار هر ۱۰ ثانیه
    return () => clearInterval(interval);
  }, []);

  const handleConfirmOrder = async (trackingCode: string) => {
    const time = deliveryTimes[trackingCode] || '۳۰ تا ۴۵ دقیقه';
    await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        trackingCode,
        status: 'confirmed',
        estimatedDeliveryTime: time,
      }),
    });
    fetchOrders();
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center border-b border-neutral-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-amber-400">پنل مدیریت سفارش‌های دریافتی</h1>
            <p className="text-sm text-neutral-400 mt-1">مشاهده فاکتور، تصویر اقلام، آدرس و تعیین وضعیت سفارشات</p>
          </div>
          <button
            onClick={fetchOrders}
            className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm transition"
          >
            🔄 بروزرسانی جدول
          </button>
        </div>

        {loading ? (
          <p className="text-center text-neutral-400 py-12">در حال دریافت اطلاعات سفارش‌ها...</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 bg-neutral-900 rounded-xl border border-neutral-800">
            <p className="text-neutral-400">هیچ سفارشی تاکنون ثبت نشده است.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-neutral-800 shadow-xl bg-neutral-900/60">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-neutral-900 border-b border-neutral-800 text-neutral-300 text-sm">
                  <th className="p-4">کد و زمان</th>
                  <th className="p-4">مشخصات مشتری</th>
                  <th className="p-4">اقلام و تصویر غذا</th>
                  <th className="p-4">مبلغ پرداختی</th>
                  <th className="p-4">وضعیت / زمان تحویل</th>
                  <th className="p-4">عملیات مدیریت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800 text-sm">
                {orders.map((order) => (
                  <tr key={order.trackingCode} className="hover:bg-neutral-800/40 transition">
                    <td className="p-4 align-top">
                      <span className="font-mono font-bold text-amber-400 block">{order.trackingCode}</span>
                      <span className="text-xs text-neutral-400 block mt-1">{order.createdAt}</span>
                    </td>
                    <td className="p-4 align-top max-w-xs">
                      <div className="font-semibold text-white">{order.customer.name}</div>
                      <div className="text-xs text-amber-300 font-mono mt-0.5">{order.customer.phone}</div>
                      <div className="text-xs text-neutral-300 mt-1 leading-relaxed">{order.customer.address}</div>
                      {order.customer.note && (
                        <div className="mt-2 text-xs bg-amber-950/40 text-amber-200 border border-amber-800/40 p-1.5 rounded">
                          <strong>یادداشت:</strong> {order.customer.note}
                        </div>
                      )}
                    </td>
                    <td className="p-4 align-top">
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 bg-neutral-950/70 p-2 rounded-lg border border-neutral-800/80">
                            <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0 bg-neutral-800">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="text-xs">
                              <p className="font-medium text-white">{item.title}</p>
                              <p className="text-neutral-400 mt-0.5">
                                {item.quantity} عدد × {item.price.toLocaleString('fa-IR')} تومان
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-4 align-top font-mono">
                      <div className="text-emerald-400 font-bold text-base">
                        {order.finalPayableAmount.toLocaleString('fa-IR')} تومان
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">
                        هزینه ارسال: {order.deliveryFee.toLocaleString('fa-IR')} تومان
                      </div>
                    </td>
                    <td className="p-4 align-top">
                      {order.status === 'pending' ? (
                        <span className="inline-block px-2.5 py-1 text-xs rounded-full bg-yellow-950/70 text-yellow-400 border border-yellow-800/50">
                          در انتظار تایید
                        </span>
                      ) : (
                        <div>
                          <span className="inline-block px-2.5 py-1 text-xs rounded-full bg-emerald-950/70 text-emerald-400 border border-emerald-800/50">
                            تایید شده
                          </span>
                          {order.estimatedDeliveryTime && (
                            <p className="text-xs text-neutral-300 mt-2">
                              زمان: <strong className="text-amber-300">{order.estimatedDeliveryTime}</strong>
                            </p>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="p-4 align-top">
                      {order.status === 'pending' ? (
                        <div className="space-y-2">
                          <input
                            type="text"
                            placeholder="مثال: ۴۰ دقیقه"
                            value={deliveryTimes[order.trackingCode] || ''}
                            onChange={(e) =>
                              setDeliveryTimes({ ...deliveryTimes, [order.trackingCode]: e.target.value })
                            }
                            className="w-full text-xs p-2 rounded bg-neutral-950 border border-neutral-700 text-white focus:outline-none focus:border-amber-400"
                          />
                          <button
                            onClick={() => handleConfirmOrder(order.trackingCode)}
                            className="w-full py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded transition"
                          >
                            تایید و ثبت زمان
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-neutral-500">عملیات انجام شد</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
