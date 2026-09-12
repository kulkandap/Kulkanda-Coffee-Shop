function validateOrderForm(event) {
    // 1. กันไม่ให้หน้าเว็บ Refresh เองเวลาส่งฟอร์ม
    event.preventDefault(); 

    // 2. ดึงค่าจาก HTML Element
    const customerName = document.getElementById("customerName").value.trim();
    const errorBox = document.getElementById("errorBox");

    // 3. เงื่อนไขตรวจชื่อ (ความยาวอย่างน้อย 1 ตัวอักษร)
    if (customerName.length < 1) {
        errorBox.textContent = "กรุณากรอกชื่อผู้สั่งซื้อ";
        return false;
    }

    errorBox.textContent = ""; // ล้างข้อความ Error ถ้าถูกต้อง
    alert("บันทึกคิวสำเร็จ!");
    return true;
}