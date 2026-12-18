# ☕ WakeCup Café (`Kulkanda-Coffee-Shop-App`)

เว็บแอปพลิเคชันระบบสั่งเครื่องดื่มและติดตามคิวร้านกาแฟในมหาวิทยาลัย (Full-Stack Web Application) พัฒนาขึ้นเพื่อฝึกปฏิบัติการออกแบบส่วนติดต่อผู้ใช้ (Frontend) การสร้าง RESTful API ด้วย Node.js/Express (Backend) และการเชื่อมต่อข้อมูลแบบ Asynchronous ผ่าน Fetch API

## ฟีเจอร์หลัก (Key Features)

- **ระบบสั่งเครื่องดื่ม (Order Form):** เลือกเมนูเครื่องดื่ม ระบุชื่อลูกค้า เลือกระดับความหวาน (0–100%) และจำนวนแก้ว พร้อมตรวจสอบความถูกต้องของข้อมูลทั้งฝั่ง Client และ Server
- **แสดงรายการคิวแบบเรียลไทม์ (Live Queue Board):** ดึงข้อมูลคิวล่าสุดจาก Backend API มาแสดงผลทันทีหลังสั่งซื้อ พร้อมรหัสคิวอัตโนมัติ (เช่น `QUEUE-001`, `QUEUE-002`) และคำนวณราคารวม
- **RESTful API & Standard Error Handling:** รองรับ `GET /api/orders`, `POST /api/orders` และ `GET /health` พร้อมระบบสร้าง `X-Request-Id` สำหรับติดตามคำขอ และส่งคืน Error ตามมาตรฐาน RFC 9457 (`application/problem+json`)
- **เอกสารประกอบการพัฒนา (Learning Journey & Reasoning Trace):** บันทึกกระบวนการคิด ผลการทดสอบ API และสรุปบทเรียนในโฟลเดอร์ `docs/`

## เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+, Fetch API, `async/await`)
- **Backend:** Node.js, Express.js, CORS
- **Documentation & Version Control:** Markdown, Git, GitHub Organization (`FullStack-169`)

## โครงสร้างโปรเจกต์ (Project Structure)

```text
campus-coffee-queue/
├── index.html
├── style.css
├── script.js
├── README.md
├── backend/
│   ├── package.json
│   └── src/
│       ├── server.js
│       ├── app.js
│       └── orders.js
└── docs/
    ├── LearningJourneyDataset.md
    └── ReasoningTrace.md
```
---
วิธีรันระบบ (How to Run)

ติดตั้ง Node.js ในเครื่อง
เปิด Terminal แยก 2 หน้าต่าง 

รัน Backend Server (Port 3001)
```bash
cd backend
npm install
npm run dev
