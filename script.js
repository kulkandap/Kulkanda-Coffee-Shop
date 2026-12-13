const API_BASE_URL = "http://localhost:3001";

const orderForm = document.getElementById("order-form");
const queueList = document.getElementById("queue-list");
const statusMessage = document.getElementById("status-message");

// ฟังก์ชันกลางสำหรับเรียก Fetch API และจัดการ HTTP Error (ตามมาตรฐาน Lab 05)
async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  const responseText = await response.text();
  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const body = responseText && isJson ? JSON.parse(responseText) : responseText || null;

  if (!response.ok) {
    const error = new Error(body?.title ?? `HTTP ${response.status}`);
    error.status = response.status;
    error.body = body;
    throw error;
  }

  return body;
}

// 1. ดึงรายการคิวทั้งหมดจาก Backend มาแสดงบนหน้าเว็บ (GET /api/orders)
async function loadOrders() {
  if (!queueList) return;
  queueList.innerHTML = "<li>กำลังโหลดรายการคิว...</li>";

  try {
    const result = await requestJson(`${API_BASE_URL}/api/orders`);
    const orders = result.data || [];

    if (orders.length === 0) {
      queueList.innerHTML = "<li>ยังไม่มีคิวออร์เดอร์ในขณะนี้</li>";
      return;
    }

    queueList.innerHTML = "";
    orders.forEach((order) => {
      const li = document.createElement("li");
      li.textContent = `${order.queueCode} | คุณ ${order.customerName} - ${order.drink} (หวาน ${order.sweetness}%) x${order.quantity} = ${order.totalPrice} บาท [${order.status}]`;
      queueList.appendChild(li);
    });
  } catch (error) {
    queueList.innerHTML = `<li>ไม่สามารถโหลดคิวได้ (${error.message}) — กรุณาตรวจสอบว่าเปิด Backend Server อยู่หรือไม่</li>`;
  }
}

// 2. ส่งคำสั่งซื้อใหม่ไปยัง Backend เมื่อกด Submit ฟอร์ม (POST /api/orders)
if (orderForm) {
  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const customerName = document.getElementById("customer-name")?.value.trim() ?? "";
    const drink = document.getElementById("drink")?.value ?? "";
    const sweetness = Number(document.getElementById("sweetness")?.value ?? 50);
    const quantity = Number(document.getElementById("quantity")?.value ?? 1);

    // Client-side Validation เบื้องต้น
    if (customerName.length < 1) {
      alert("กรุณากรอกชื่อลูกค้าอย่างน้อย 1 ตัวอักษร");
      return;
    }
    if (!Number.isInteger(sweetness) || sweetness < 0 || sweetness > 100) {
      alert("ระดับความหวานต้องอยู่ระหว่าง 0 ถึง 100%");
      return;
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      alert("จำนวนแก้วต้องอย่างน้อย 1 แก้ว");
      return;
    }

    try {
      const created = await requestJson(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customerName,
          drink,
          sweetness,
          quantity
        })
      });

      const order = created.data;
      if (statusMessage) {
        statusMessage.textContent = `สั่งซื้อสำเร็จ! รหัสคิวของคุณคือ ${order.queueCode} (รวม ${order.totalPrice} บาท)`;
      } else {
        alert(`สั่งซื้อสำเร็จ! รหัสคิว: ${order.queueCode} (รวม ${order.totalPrice} บาท)`);
      }

      orderForm.reset();
      await loadOrders(); // โหลดรายการคิวล่าสุดมาอัปเดตหน้าจอทันที
    } catch (error) {
      const serverMsg = error.body?.errors
        ? JSON.stringify(error.body.errors)
        : error.message;
      alert(`เกิดข้อผิดพลาด (${error.status || "Network"}): ${serverMsg}`);
    }
  });
}

// โหลดรายการคิวทันทีเมื่อเปิดหน้าเว็บ
document.addEventListener("DOMContentLoaded", loadOrders);