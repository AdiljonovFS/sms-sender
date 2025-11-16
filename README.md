# SMS Yuborish Tizimi

SIM karta orqali avtomatik SMS yuborish tizimi. USB GSM modem yoki dongle orqali SMS paketdan foydalanib xabar yuborish.

## 🚀 Xususiyatlar

- ✅ SIM karta SMS paketidan foydalanish
- ✅ Bitta SMS yuborish
- ✅ Excel fayldan ommaviy SMS yuborish
- ✅ SMS navbati boshqaruvi
- ✅ Real-time holat ko'rsatish
- ✅ SMS tarixi va statistika
- ✅ Zamonaviy va responsive dizayn

## 📋 Talablar

### Apparat
- USB GSM Modem yoki Dongle (Huawei, ZTE va boshqalar)
- SIM karta (SMS paketi bilan)
- USB port

### Dasturiy ta'minot
- Node.js (v14 yoki yuqori)
- npm yoki yarn

## 🔧 O'rnatish

### 1. Backend o'rnatish

```bash
cd backend
npm install
```

### 2. Frontend o'rnatish

```bash
cd frontend
npm install
```

## 🎯 Ishga tushirish

### 1. Backend serverni ishga tushirish

```bash
cd backend
npm start
```

Backend 5000-portda ishga tushadi: http://localhost:5000

### 2. Frontend ilovasini ishga tushirish

Yangi terminal oynasida:

```bash
cd frontend
npm start
```

Frontend 3000-portda ochiladi: http://localhost:3000

## 📱 Modemni ulash

### Windows
1. GSM modemni kompyuterga ulang
2. Device Manager da portni toping (masalan: COM3, COM4)
3. Ilova ichida shu portni tanlang va "Ulash" tugmasini bosing

### Linux
1. GSM modemni kompyuterga ulang
2. Terminal orqali portni toping:
```bash
ls /dev/ttyUSB* # yoki
ls /dev/ttyACM*
```
3. Foydalanuvchiga port ruxsatini bering:
```bash
sudo usermod -a -G dialout $USER
sudo chmod 666 /dev/ttyUSB0  # yoki sizning portingiz
```
4. Kompyuterni qayta ishga tushiring yoki sessiyadan chiqib qayta kiring
5. Ilova ichida portni tanlang va "Ulash" tugmasini bosing

### macOS
1. GSM modemni kompyuterga ulang
2. Terminal orqali portni toping:
```bash
ls /dev/cu.* | grep -i usb
```
3. Ilova ichida portni tanlang va "Ulash" tugmasini bosing

## 📊 Excel fayl formati

Excel faylingiz quyidagi formatda bo'lishi kerak:

| phone         | ism      |
|---------------|----------|
| +998901234567 | Ali      |
| +998901234568 | Vali     |
| +998901234569 | Sardor   |

Yoki:

| telefon       | familiya |
|---------------|----------|
| 998901234567  | Aliyev   |
| 998901234568  | Valiyev  |

**Muhim:** 
- Birinchi ustunda telefon raqamlar bo'lishi kerak
- Ustun nomi: `phone`, `telefon`, `number`, `raqam` (kichik yoki katta harf)
- Telefon formatlar: `+998901234567` yoki `998901234567`

## 🎮 Foydalanish

### Bitta SMS yuborish
1. "Bitta SMS" tabini tanlang
2. Telefon raqamni kiriting (masalan: +998901234567)
3. Xabar matnini yozing
4. "SMS Yuborish" tugmasini bosing

### Ommaviy SMS yuborish
1. "Ommaviy SMS" tabini tanlang
2. Excel faylni yuklang (telefon raqamlar bilan)
3. Umumiy xabar matnini yozing
4. "Excel Yuklash va Yuborish" tugmasini bosing

### Navbat va Tarix
- **Navbat:** Yuborilishini kutayotgan SMS lar
- **Tarix:** Yuborilgan va xatolik bo'lgan SMS lar
- **Statistika:** Real-time holat ma'lumotlari

## 🔍 Muammolarni hal qilish

### Modem topilmayapti
- USB kabelni tekshiring
- Drayverlar o'rnatilganligini tekshiring
- Boshqa USB portga ulab ko'ring
- Device Manager/Terminal da port ko'rinishini tekshiring

### SMS yuborilmayapti
- SIM karta to'g'ri o'rnatilganini tekshiring
- SIM kartada SMS paketi borligini tekshiring
- PIN kod o'chirilganini tekshiring
- Signal borligini tekshiring

### Port ruxsat xatoligi (Linux)
```bash
sudo usermod -a -G dialout $USER
sudo chmod 666 /dev/ttyUSB0
```
Keyin kompyuterni qayta ishga tushiring.

## 🛠 Texnologiyalar

### Backend
- Node.js
- Express.js
- SerialPort (GSM modem bilan aloqa)
- Multer (fayl yuklash)
- XLSX (Excel o'qish)

### Frontend
- React.js
- Tailwind CSS
- Axios (HTTP so'rovlar)
- React Icons

## 📝 AT Komandalar

Tizim quyidagi AT komandalardan foydalanadi:

- `AT` - Modemni test qilish
- `AT+CMGF=1` - Text mode ga o'tish
- `AT+CSCS="GSM"` - Character set
- `AT+CMGS="telefon"` - SMS yuborish

## ⚡ Xususiyatlar

- Avtomatik navbat boshqaruvi
- Har bir SMS orasida 2 soniya kutish (operator cheklovlari uchun)
- Real-time holat yangilanishi (har 3 soniyada)
- Xatoliklarni qayta ishlash
- Responsive dizayn (mobil va desktop)

## 🔐 Xavfsizlik

- CORS yoqilgan (faqat frontend dan so'rovlar)
- Fayl yuklash cheklangan (faqat Excel)
- AT komandalar xavfsizligi
- Port ruxsatlari tekshiruvi

## 📞 Qo'llab-quvvatlash

Muammolar yoki savollar bo'lsa, issue oching yoki bog'laning.

## 📄 Litsenziya

MIT License - o'z loyihalaringizda erkin foydalaning.

## 🎯 Kelajakdagi rejalar

- [ ] SMS shablonlari
- [ ] Rejali SMS yuborish
- [ ] Ko'p SIM karta qo'llab-quvvatlash
- [ ] SMS javoblarini qabul qilish
- [ ] Statistika eksport (PDF, Excel)
- [ ] Telegram bot integratsiyasi

---

**Muvaffaqiyatli SMS yuborish! 🚀📱**
