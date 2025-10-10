# Please do this first
1. npm install ทั้งใน folder frontend และ folder backend ก่อนนะครับ
2. npx prisma generate ใน folder backend
3. การรันของผมคือ frontend -> npm run dev และ backend -> npx nodemon server.js


# 📝 TodoList API Testing (Postman)

การทดสอบ API สำหรับระบบ **TodoList** ผ่าน **Postman**

---

## 1. Create Todo
**คำสั่ง:** `POST /api/todos`

> สร้างรายการ Todo ใหม่ในระบบ

<img width="1793" height="928" alt="Create_New_Todo" src="https://github.com/user-attachments/assets/bcca3b61-be3d-4877-99f7-d750b6e6ecd9" />

---

## 2. Get All Todos
**คำสั่ง:** `GET /api/todos`

> ดึงข้อมูล Todo ทั้งหมดจากฐานข้อมูล

<img width="1789" height="928" alt="Get_All_todoData" src="https://github.com/user-attachments/assets/e0766acc-87d6-4c28-930f-173f20dfdcb6" />

---

## 3. Update Todo
**คำสั่ง:** `PATCH /api/todos/:id`

> แก้ไขข้อมูลของ Todo ตาม ID ที่ระบุ

<img width="1789" height="927" alt="Update_Todo" src="https://github.com/user-attachments/assets/1254e658-a41a-4f61-abac-d67f154808c8" />

---

## 4. Delete Todo
**คำสั่ง:** `DELETE /api/todos/:id`

> ลบ Todo ออกจากระบบ พร้อมตัวอย่างภาพประกอบทีละขั้นตอน

### 🔹 ก่อนลบ
<img width="480" height="466" alt="before_delete" src="https://github.com/user-attachments/assets/55c91924-4e47-4787-bf20-f8df7f810eb4" />

### 🔹 ยิง Delete API
<img width="1790" height="927" alt="Delete_todo" src="https://github.com/user-attachments/assets/ec3c5256-e0c8-4f33-9c77-169d03e1e7d4" />

### 🔹 หลังลบ
<img width="477" height="418" alt="after_delete" src="https://github.com/user-attachments/assets/0e117b4b-7104-4759-98aa-c53efe1995c5" />

---

## ✅ สรุปผลการทดสอบ
API ทั้ง 4 ฟังก์ชันทำงานได้ถูกต้องตามที่ออกแบบไว้ ได้แก่

- สร้าง Todo (`POST`)
- อ่าน Todo (`GET`)
- แก้ไข Todo (`PATCH`)
- ลบ Todo (`DELETE`)

---
