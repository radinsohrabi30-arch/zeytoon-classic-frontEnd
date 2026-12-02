'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// مختصات پیش‌فرض تبریز (در صورت خالی بودن مختصات ورودی)
const DEFAULT_LAT = 38.0800;
const DEFAULT_LNG = 46.2919;

interface MapPickerProps {
  latitude?: number;
  longitude?: number;
  onLocationChange: (lat: number, lng: number) => void;
}

export default function MapPicker({
  latitude,
  longitude,
  onLocationChange,
}: MapPickerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  // اطمینان از معتبر بودن مقادیر عددی مختصات
  const safeLat = typeof latitude === 'number' && !isNaN(latitude) ? latitude : DEFAULT_LAT;
  const safeLng = typeof longitude === 'number' && !isNaN(longitude) ? longitude : DEFAULT_LNG;

  // آیکن سفارشی با تم رستوران زیتون و بدون وابستگی به فایل‌های ناقص
  const customPinIcon = L.divIcon({
    className: 'custom-map-pin',
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%, -100%);">
        <div style="background:#dfb755;color:#000;padding:5px 9px;border-radius:20px;font-size:11px;font-weight:bold;box-shadow:0 4px 15px rgba(0,0,0,0.5);margin-bottom:3px;white-space:nowrap;font-family:sans-serif;">
          محل تحویل
        </div>
        <svg width="34" height="42" viewBox="0 0 24 24" fill="#dfb755" stroke="#122014" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 6px 10px rgba(0,0,0,0.45));">
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" fill="#122014" stroke="#dfb755" stroke-width="1" />
        </svg>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });

  // ۱. راه‌اندازی اولیه نقشه
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [safeLat, safeLng],
        zoom: 15,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const marker = L.marker([safeLat, safeLng], {
        icon: customPinIcon,
        draggable: true,
      }).addTo(map);

      // رویداد جابجایی دستی مارکر
      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        onLocationChange(pos.lat, pos.lng);
      });

      // رویداد کلیک روی نقشه
      map.on('click', (e: L.LeafletMouseEvent) => {
        marker.setLatLng(e.latlng);
        onLocationChange(e.latlng.lat, e.latlng.lng);
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;

      // ری‌سایز نقشه برای بارگذاری صحیح در مودال
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 300);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // ۲. به‌روزرسانی مکان با تغییر از بیرون (مثلا بعد از جستجوی آدرس)
  useEffect(() => {
    if (mapInstanceRef.current && markerRef.current) {
      const current = markerRef.current.getLatLng();
      if (current.lat !== safeLat || current.lng !== safeLng) {
        markerRef.current.setLatLng([safeLat, safeLng]);
        mapInstanceRef.current.setView([safeLat, safeLng], mapInstanceRef.current.getZoom());
      }
    }
  }, [safeLat, safeLng]);

  return (
    <div
      ref={mapContainerRef}
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#09120a]"
      style={{ minHeight: '320px', zIndex: 1 }}
    />
  );
}
