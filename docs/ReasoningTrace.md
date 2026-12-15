# Reasoning Trace & Test Cases

## RT-001: Project Setup & Repo Hygiene (Lab 01)
- **Goal:** ตั้งโครงสร้างโฟลเดอร์และสถาปัตยกรรม Git ให้เป็นระเบียบตามมาตรฐานรายวิชา
- **Reasoning:** แยกไฟล์ฝั่งหน้าบ้าน (`index.html`, `style.css`, `script.js`), โฟลเดอร์เอกสาร (`docs/`), และส่วนหลังบ้าน (`backend/`) ออกจากกัน พร้อมตั้งค่า `.gitignore` เพื่อป้องกันโฟลเดอร์ `node_modules` และไฟล์ `.env` หลุดเข้า Repository
- **Verification:** ตรวจสอบผ่าน `git status --short` และยืนยันความสะอาดของโครงสร้างก่อน Push ขึ้น GitHub

## RT-002: Form Validation Test Cases (Campus Coffee Queue - Lab 02–04)

| Case | Customer Name | Drink & Sweetness | Quantity | Expected Result |
| --- | --- | --- | --- | --- |
| 1. ไม่ระบุชื่อผู้สั่ง (ค่าว่าง) | `""` | Espresso (50%) | 1 | แสดง Error แจ้งเตือนให้กรอกชื่อผู้สั่งซื้อ |
| 2. ชื่อ 1 ตัวอักษร (ผ่าน) | `"A"` | Latte (100%) | 1 | บันทึกคิวสำเร็จ แสดงข้อความยืนยันพร้อมรหัสคิว และล้างค่าในฟอร์ม |
| 3. ระดับความหวานผิดเงื่อนไข | `"Kulkanda"` | Matcha Latte (-10%) | 1 | แสดง Error: ระดับความหวานต้องอยู่ระหว่าง 0 - 100% |
| 4. ข้อมูลถูกต้องสมบูรณ์ | `"Kulkanda"` | Matcha Latte (50%) | 2 | บันทึกคิวสำเร็จ แสดงราคารวม 120 บาท และรหัสคิว |

## RT-003: Backend REST API & Order Status Progression (Lab 05)
- **Goal:** เชื่อมต่อฟอร์มสั่งซื้อเข้ากับ Express API (`POST /api/orders`, `GET /api/orders`) และเพิ่มระบบเลื่อนสถานะคิว (`PATCH /api/orders/:id`)
- **Reasoning:** 
  1. ปรับ `id` ขององค์ประกอบใน `index.html` (`order-form`, `customer-name`, `drink`, `queue-list`, `status-message`) ให้ตรงกับตัวแปรใน `script.js` เพื่อป้องกันการส่งฟอร์มแบบ GET ที่ทำให้หน้าเว็บรีโหลดและคิวหาย
  2. เพิ่ม Endpoint `PATCH /api/orders/:id` ใน `backend/src/app.js` พร้อมตรวจสอบสถานะที่อนุญาต (`waiting`, `making`, `ready`, `completed`) และคืนค่าตามมาตรฐาน `application/problem+json` เมื่อพบ Error (`404` / `422`)
  3. สร้างปุ่มกดเปลี่ยนสถานะต่อท้ายรายการคิวบนหน้าเว็บเพื่อให้กดเลื่อนสถานะต่อเนื่องได้ทันที

| Test Case | Endpoint / Action | Input / Payload | Expected Result |
| --- | --- | --- | --- |
| 1. ดึงรายการคิวทั้งหมด | `GET /api/orders` | - | คืนค่า HTTP `200 OK` พร้อมรายการคิวใน `data` และแนบ Header `X-Request-Id` |
| 2. สร้างออร์เดอร์ใหม่ผ่านหน้าเว็บ | `POST /api/orders` | `{"customerName":"Kulkanda","drink":"Latte","sweetness":50,"quantity":1}` | คืนค่า HTTP `201 Created` ออกรหัสคิวใหม่ (`QUEUE-001` / `QUEUE-002`) และอัปเดตรายการบนหน้าเว็บทันที |
| 3. เลื่อนสถานะคิวตามลำดับ | `PATCH /api/orders/:id` | กดปุ่ม `เริ่มชง` -> `ชงเสร็จแล้ว` -> `รับของแล้ว` | คืนค่า HTTP `200 OK` สถานะเปลี่ยนจาก `waiting` -> `making` -> `ready` -> `completed` ตามลำดับ |
| 4. ส่งสถานะที่ไม่ถูกต้อง | `PATCH /api/orders/1` | `{"status":"invalid"}` | คืนค่า HTTP `422 Unprocessable Entity` ในรูปแบบ `application/problem+json` |
| 5. เรียกออร์เดอร์ที่ไม่มีอยู่จริง | `PATCH /api/orders/999` | `{"status":"making"}` | คืนค่า HTTP `404 Not Found` ในรูปแบบ `application/problem+json` |