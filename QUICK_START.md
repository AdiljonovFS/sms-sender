# 🚀 TEZKOR BOSHLASH

## 1-QADAM: Node.js o'rnatish (agar yo'q bo'lsa)

### Windows
1. https://nodejs.org saytidan yuklang
2. O'rnating va kompyuterni qayta ishga tushiring

### Linux
```bash
sudo apt update
sudo apt install nodejs npm
```

### macOS
```bash
brew install node
```

## 2-QADAM: Loyihani ishga tushirish

### Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```

✅ Backend tayyor: http://localhost:5000

### Frontend (Terminal 2 - yangi terminal)
```bash
cd frontend
npm install
npm start
```

✅ Frontend ochiladi: http://localhost:3000

## 3-QADAM: Modemni ulash

1. USB GSM modemni kompyuterga ulang
2. Brauzerda http://localhost:3000 ga kiring
3. "Portlar" ro'yxatidan modem portini tanlang:
   - Windows: COM3, COM4 va hokazo
   - Linux: /dev/ttyUSB0, /dev/ttyUSB1
   - macOS: /dev/cu.usbserial-xxx
4. "Ulash" tugmasini bosing

## 4-QADAM: SMS yuborish

### Bitta SMS
1. "Bitta SMS" tabini tanlang
2. Telefon: +998901234567
3. Xabar: "Assalomu alaykum!"
4. "SMS Yuborish"

### Ommaviy SMS
1. "Ommaviy SMS" tabini tanlang
2. `namuna-telefon-raqamlar.xlsx` faylini yuklang
3. Xabar: "Hurmatli mijozlar..."
4. "Excel Yuklash va Yuborish"

## ⚡ Tezkor Maslahatlar

### SIM karta tayyorlash
- PIN kodni o'chiring
- SMS paketi faol ekanligini tekshiring
- Signal borligini tekshiring

### Linux uchun ruxsat
```bash
sudo chmod 666 /dev/ttyUSB0
sudo usermod -a -G dialout $USER
```
Keyin kompyuterni qayta ishga tushiring.

### Port topish

**Windows:**
- Device Manager > Ports (COM & LPT)

**Linux:**
```bash
ls /dev/ttyUSB*
ls /dev/ttyACM*
```

**macOS:**
```bash
ls /dev/cu.* | grep usb
```

## 🔧 Muammolar?

### Modem topilmayapti
- USB ni qayta ulab ko'ring
- Drayver o'rnatilganini tekshiring
- Boshqa USB portga ulab ko'ring

### npm install xatoligi
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Port band
Backend 5000 yoki Frontend 3000 band bo'lsa:

Backend (.env):
```
PORT=5001
```

Frontend (package.json):
```json
"start": "PORT=3001 react-scripts start"
```

## 📱 Excel Format

| phone         | ism    |
|---------------|--------|
| +998901234567 | Ali    |
| +998901234568 | Vali   |

**Namuna fayl:** `namuna-telefon-raqamlar.xlsx`

## ✅ Tayyor!

Endi tizimingiz ishga tushdi! SMS yuborishni boshlang! 🎉

---

**Muammo bo'lsa:**
1. README.md ni o'qing
2. EXCEL_FORMAT.md ni ko'ring
3. Backend/Frontend terminalda xatoliklarni tekshiring
