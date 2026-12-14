# Reasoning Trace & Test Cases

## RT-001: Project Setup & Repo Hygiene (Lab 01)
- **Goal:** ตั้งโครงสร้างโฟลเดอร์และสถาปัตยกรรม Git ให้เป็นระเบียบตามมาตรฐานวิชา DTI 201
- **Verification:** ตรวจสอบผ่าน `git status --short` และมั่นใจว่าไม่มีไฟล์ลับอย่าง `.env` หลุดเข้า Git

## RT-002: Form Validation Test Cases (Campus Coffee Queue)

| Case | Customer Name | Drink & Sweetness | Expected Result |
| --- | --- | --- | --- |
| 1. ไม่ระบุชื่อผู้สั่ง (ค่าว่าง) | `""` | Espresso (50%) | แสดง Error: กรุณากรอกชื่อผู้สั่งซื้อ |
| 2. ชื่อ 1 ตัวอักษร (ผ่าน) | `"A"` | Latte (100%) | บันทึกคิวสำเร็จ แสดงรหัสคิว และล้างค่าในฟอร์ม |
| 3. ระดับความหวานผิดเงื่อนไข | `"Kulkanda"` | Cappuccino (-10%) | แสดง Error: ระดับความหวานต้องอยู่ระหว่าง 0 - 100% |
| 4. ข้อมูลถูกต้องสมบูรณ์ | `"Kulkanda"` | Matcha Latte (50%) | บันทึกคิวสำเร็จ แสดงรหัสคิว และล้างค่าในฟอร์ม |
| 5. ส่งคำสั่งซื้อซ้ำ | `"Kulkanda"` | Americano (0%) | คิวเพิ่มขึ้นต่อเนื่อง 2 รายการอย่างถูกต้อง |
## Backend API & Integration Test Cases (Lab 05 / Express API)

| Test ID | Endpoint / Action | Input / Condition | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-BE-01 | `GET /health` | เรียกเช็กสถานะเซิร์ฟเวอร์ | `200 OK` (`{"status":"ok"}`) | ได้ `200 OK` พร้อม `X-Request-Id` | Pass |
| TC-BE-02 | `GET /api/orders` | โหลดหน้าเว็บ `index.html` | แสดงรายการคิวเริ่มต้น (`QUEUE-001`) | แสดงคิวของ Kulkanda บนหน้าเว็บ | Pass |
| TC-BE-03 | `POST /api/orders` | กรอกชื่อ, เลือกเมนู, กดสั่งซื้อ | `201 Created` และคิวใหม่เพิ่มบนหน้าจอ | สร้าง `QUEUE-002` และอัปเดตรายการทันที | Pass |
| TC-BE-04 | `GET /not-found` | เข้า URL ที่ไม่มีในระบบ | `404 Not Found` (`application/problem+json`) | ได้ `404` พร้อม `requestId` ตรงกับ Header | Pass |