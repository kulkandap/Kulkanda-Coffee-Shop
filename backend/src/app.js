import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import { orders } from './orders.js';

export const app = express();
app.disable('x-powered-by');
app.use(cors());

// Middleware สร้าง Request ID และแนบ Header X-Request-Id
app.use((req, res, next) => {
  req.requestId = randomUUID();
  res.set('X-Request-Id', req.requestId);
  next();
});

app.use(express.json());

const drinkPrices = {
  Espresso: 45,
  Latte: 55,
  'Matcha Latte': 60,
};

const allowedStatuses = ['waiting', 'making', 'ready', 'completed'];

// 1. ตรวจสุขภาพ Server (Health Check)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'campus-coffee-queue-api' });
});

// 2. ดึงรายการคิวทั้งหมด (GET /api/orders)
app.get('/api/orders', (req, res) => {
  res.json({ data: orders });
});

// 3. รับคำสั่งซื้อใหม่ (POST /api/orders) พร้อม Validation แบบ Problem JSON
app.post('/api/orders', (req, res) => {
  const { customerName, drink, sweetness, quantity } = req.body ?? {};
  const errors = {};

  const cleanName = typeof customerName === 'string' ? customerName.trim() : '';
  if (cleanName.length < 1) {
    errors.customerName = ['Customer name must be at least 1 character'];
  }

  if (!drink || !drinkPrices[drink]) {
    errors.drink = ['Invalid drink selection'];
  }

  const sweetNum = Number(sweetness);
  if (!Number.isInteger(sweetNum) || sweetNum < 0 || sweetNum > 100) {
    errors.sweetness = ['Sweetness must be an integer between 0 and 100'];
  }

  const qtyNum = Number(quantity);
  if (!Number.isInteger(qtyNum) || qtyNum < 1) {
    errors.quantity = ['Quantity must be at least 1'];
  }

  if (Object.keys(errors).length > 0) {
    return res.status(422).type('application/problem+json').json({
      type: 'about:blank',
      title: 'Invalid input',
      status: 422,
      requestId: req.requestId,
      errors,
    });
  }

  const nextId = orders.length + 1;
  const newOrder = {
    id: nextId,
    queueCode: `QUEUE-${String(nextId).padStart(3, '0')}`,
    customerName: cleanName,
    drink,
    sweetness: sweetNum,
    quantity: qtyNum,
    totalPrice: drinkPrices[drink] * qtyNum,
    status: 'waiting',
  };

  orders.push(newOrder);

  res
    .status(201)
    .location(`/api/orders/${newOrder.id}`)
    .json({ data: newOrder });
});

// 4. อัปเดตสถานะคิว (PATCH /api/orders/:id)
app.patch('/api/orders/:id', (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body ?? {};
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return res.status(404).type('application/problem+json').json({
      type: 'about:blank',
      title: 'Order not found',
      status: 404,
      requestId: req.requestId,
    });
  }

  if (!allowedStatuses.includes(status)) {
    return res.status(422).type('application/problem+json').json({
      type: 'about:blank',
      title: 'Invalid status',
      status: 422,
      requestId: req.requestId,
      errors: { status: [`Status must be one of: ${allowedStatuses.join(', ')}`] },
    });
  }

  order.status = status;
  res.json({ data: order });
});

// 5. Route ไม่พบ (404 Problem JSON)
app.use((req, res) => {
  res.status(404).type('application/problem+json').json({
    type: 'about:blank',
    title: 'Endpoint not found',
    status: 404,
    requestId: req.requestId,
  });
});

// 6. Error Handler (500 Problem JSON)
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  res.status(500).type('application/problem+json').json({
    type: 'about:blank',
    title: 'Internal server error',
    status: 500,
    requestId: req.requestId,
  });
});