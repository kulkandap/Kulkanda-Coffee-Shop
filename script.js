document.addEventListener("DOMContentLoaded", () => {
  const coffeeForm = document.getElementById("coffee-form");
  const errorBox = document.getElementById("form-error");

  // ตารางราคาเครื่องดื่มสำหรับคำนวณ
  const drinkPrices = {
    Espresso: 45,
    Latte: 55,
    "Matcha Latte": 60,
  };

  let queueNumber = 1;

  coffeeForm.addEventListener("submit", (event) => {
    event.preventDefault(); // ป้องกันหน้าเว็บ Refresh

    // ดึงค่าจากฟอร์ม
    const customerName = document.getElementById("customerName").value.trim();
    const drinkSelect = document.getElementById("drinkSelect").value;
    const sweetness = parseInt(document.getElementById("sweetness").value, 10);
    const quantity = parseInt(document.getElementById("quantity").value, 10);

    // 1. Validation: ตรวจสอบชื่อผู้สั่งซื้อ (ต้องมีอย่างน้อย 1 ตัวอักษร)
    if (customerName.length < 1) {
      errorBox.textContent = "กรุณากรอกชื่อผู้สั่งซื้อ";
      return;
    }

    // 2. Validation: ตรวจสอบระดับความหวาน (0 - 100%)
    if (isNaN(sweetness) || sweetness < 0 || sweetness > 100) {
      errorBox.textContent = "ระดับความหวานต้องอยู่ระหว่าง 0 - 100%";
      return;
    }

    // ล้างข้อความ Error ถ้าข้อมูลถูกต้อง
    errorBox.textContent = "";

    // คำนวณราคารวม
    const pricePerUnit = drinkPrices[drinkSelect] || 0;
    const totalPrice = pricePerUnit * quantity;

    // สร้างรหัสคิว
    const queueCode = `QUEUE-${String(queueNumber).padStart(3, "0")}`;
    queueNumber++;

    // แสดงผลการสั่งซื้อ
    alert(
      `สั่งซื้อสำเร็จ!\n` +
      `------------------------\n` +
      `รหัสคิว: ${queueCode}\n` +
      `คุณ: ${customerName}\n` +
      `รายการ: ${drinkSelect} (${quantity} แก้ว)\n` +
      `ความหวาน: ${sweetness}%\n` +
      `ราคารวม: ${totalPrice} บาท`
    );

    // ล้างค่าในฟอร์ม
    coffeeForm.reset();
  });
});