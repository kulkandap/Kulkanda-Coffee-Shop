## LJ-001: เริ่มต้น repo และจัดโครงสร้างแอปพลิเคชัน

- Week: 1
- Topic: git, web foundation, repo hygiene
- Problem: ยังไม่เห็นภาพชัดเจนว่าเว็บแอปพลิเคชันทำงานแยกเป็นชั้นๆ อย่างไร
- Evidence: สามารถวาดและอธิบาย flow (Browser -> Request -> Server/API -> DB -> Response -> Browser) ได้
- Verification: สร้างโครงสร้างโฟลเดอร์สำเร็จ เปิดหน้าเว็บได้ และใช้ `git status` ตรวจสอบความสะอาดของ Repo
- Lesson: การเริ่มต้นโปรเจกต์ที่ดีต้องเริ่มจากการวางโครงสร้าง Repo Hygiene ให้เป็นระเบียบ และมี `.gitignore` เพื่อป้องกันไฟล์ลับหลุดขึ้น Git
- Tags: git, web-basics, repo-hygiene, campus-coffee-queue
- RAG ready: true 
## LJ-002: การสร้าง UI และระบบตรวจสอบฟอร์มคำสั่งซื้อ

- Week: 2
- Topic: semantic html, responsive css, javascript validation, DOM manipulation
- Problem: ต้องการให้ฟอร์มรองรับชื่อลูกค้าที่มีความยาวสั้นเพียง 1 ตัวอักษร (เช่น ชื่อย่อ A, B) โดยไม่โดนระบบ Reject
- Evidence: เขียนโค้ดตรวจสอบเงื่อนไข `customerName.length < 1` และสามารถแสดงข้อความเตือนเมื่อช่องชื่อเป็นค่าว่างได้ถูกต้อง
- Verification: ทดสอบป้อนค่าผ่านหน้า Browser ด้วย Test Cases ต่างๆ ทั้งกรณีเว้นว่าง, ใส่ชื่อ 1 ตัวอักษร และใส่ความหวานเกินเกณฑ์
- Lesson: การทำ Form Validation บน Client-side ช่วยเพิ่ม User Experience ที่ดี และป้องกันข้อมูลที่ไม่ถูกต้องเบื้องต้นก่อนส่งไปยัง Backend
- Tags: html, css, javascript, form-validation, dom
- RAG ready: true
## LJ-003: การสร้าง RESTful API ด้วย Express และการเชื่อมต่อ Fetch API

- Week: 5
- Topic: nodejs, express, rest-api, fetch, cors, problem-json
- Problem: ข้อมูลออร์เดอร์ฝั่งหน้าบ้านเดิมถูกเก็บชั่วคราวด้วย alert() ทำให้ไม่สามารถแชร์คิวหรือประมวลผลข้อมูลผ่านเซิร์ฟเวอร์จริงได้
- Evidence: สร้าง Express Server ในโฟลเดอร์ `backend/` รองรับ `GET /api/orders` และ `POST /api/orders` พร้อมแนบ `X-Request-Id` และเชื่อมต่อหน้าบ้านด้วย `fetch()` ผ่าน `requestJson()`
- Verification: ทดสอบยิง API ด้วยเบราว์เซอร์และสั่งซื้อผ่านหน้าเว็บ `index.html` พบว่าคิวอัปเดตจาก Backend (`QUEUE-001`, `QUEUE-002`) และจัดการ Error สถานะ 422/404 แบบ `application/problem+json` ได้ถูกต้อง
- Lesson: การแยกส่วน Frontend และ Backend ช่วยให้ระบบตรวจสอบข้อมูลได้รัดกุมขึ้น (Server-side Validation) และเข้าใจการทำงานแบบ Asynchronous ด้วย `async/await`
- Tags: nodejs, express, api, fetch, async-await, campus-coffee-queue
- RAG ready: true