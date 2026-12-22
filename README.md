# Fantasy Calendar สำหรับ Owlbear Rodeo

## ติดตั้ง
1. สร้าง repository แบบ Public ชื่อ `Calender` บน GitHub
2. อัปโหลดไฟล์ทั้งหมดไว้ที่ชั้นนอกสุดของ repo (Add file > Upload files)
3. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save
4. รอจน `https://USERNAME.github.io/Calender/manifest.json` เปิดได้
5. ใน Owlbear Rodeo: หน้าโปรไฟล์ > Add Extension > วางลิงก์ข้อ 4 แล้วเปิดใช้ extension ในห้อง

ถ้าตั้งชื่อ repo อื่น ให้แก้ `/Calender/` ใน `manifest.json` ทุกจุด

## การใช้งาน
- GM: สร้าง / สลับ / ตั้งค่า / ลบปฏิทิน, เลื่อนวัน, เพิ่มวันสำคัญ
- ผู้เล่น: ดูปฏิทินที่ GM เลือกอยู่ และเปิดดูเดือนอื่นได้
- ดวงจันทร์: เฟสแรกคือจันทร์ดับ ครึ่งรอบคือจันทร์เต็มดวง (จำนวนเฟสเลขคู่จึงจะมีวันเต็มดวงพอดี)

## ข้อจำกัด
- ข้อมูลเก็บใน room metadata ซึ่งจำกัด 16 kB และใช้ร่วมกับ extension อื่น
- ปฏิทินแยกกันในแต่ละห้อง
- วันสำคัญที่ผู้เล่นเห็นคือทั้งหมด ยังไม่มีแบบซ่อนเฉพาะ GM
