import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'orders.json');

const ensureDb = () => {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2), 'utf-8');
};

const getOrders = (): any[] => {
  ensureDb();
  try {
    const content = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(content || '[]');
  } catch {
    return [];
  }
};

const saveOrders = (orders: any[]) => {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(orders, null, 2), 'utf-8');
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orders = getOrders();

    const newOrder = {
      trackingCode: 'ZYT-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      status: 'pending',
      estimatedDeliveryTime: null,
      customer: {
        name: body.name || 'مشتری',
        phone: body.phone || '',
        address: body.address || '',
        note: body.note || '',
      },
      items: body.items || [],
      itemsTotal: body.itemsTotal || 0,
      deliveryFee: body.deliveryFee || 0,
      finalPayableAmount: body.finalPayableAmount || 0,
    };

    orders.unshift(newOrder);
    saveOrders(orders);

    return NextResponse.json({ success: true, order: newOrder });
  } catch (error) {
    console.error('Save Order Error:', error);
    return NextResponse.json({ success: false, error: 'خطای سرور در ثبت اطلاعات' }, { status: 500 });
  }
}

export async function GET() {
  const orders = getOrders();
  return NextResponse.json({ success: true, orders });
}
