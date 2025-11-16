# 📱 SMS YUBORISH TIZIMI

## 🎯 Loyiha haqida

Bu to'liq ishlaydigan SMS yuborish tizimi bo'lib, **SIM karta orqali** va **SMS paketdan** foydalanib avtomatik xabar yuboradi. 

## ✨ Asosiy imkoniyatlar

✅ **SIM kartadan to'g'ridan-to'g'ri SMS yuborish**
✅ **Excel fayldan ommaviy SMS**
✅ **Bitta SMS yuborish**
✅ **Real-time navbat va tarix**
✅ **Zamonaviy va chiroyli dizayn**
✅ **To'liq responsiv (mobil va desktop)**

## 📂 Loyiha tuzilishi

```
sms-sender/
├── backend/                 # Node.js + Express server
│   ├── server.js           # Asosiy server fayli
│   ├── package.json        # Backend dependencies
│   └── .env                # Konfiguratsiya
│
├── frontend/               # React + Tailwind ilovasi
│   ├── src/
│   │   ├── App.js         # Asosiy React komponenti
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Tailwind + custom styles
│   ├── public/
│   │   └── index.html     # HTML shablon
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind sozlamalari
│
├── README.md              # To'liq qo'llanma
├── QUICK_START.md         # Tezkor boshlash
├── EXCEL_FORMAT.md        # Excel format qo'llanmasi
└── namuna-telefon-raqamlar.xlsx  # Namuna fayl
```

## 🛠 Texnologiyalar

### Backend
- **Node.js** - Server muhiti
- **Express.js** - Web framework
- **SerialPort** - GSM modem bilan aloqa (AT komandalar)
- **Multer** - Fayl yuklash
- **XLSX** - Excel fayllarni o'qish

### Frontend
- **React.js** - UI kutubxonasi
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Icons** - Ikonlar

## 🚀 Qanday ishlaydi?

1. **USB GSM Modem** kompyuterga ulanadi
2. **SIM karta** modemga o'rnatiladi
3. **Backend** SerialPort orqali modem bilan aloqa qiladi
4. **AT komandalar** orqali SMS yuboriladi
5. **Frontend** React orqali foydalanuvchi interfeysi ta'minlaydi
6. **SMS navbati** har bir xabar ketma-ket yuborilishini ta'minlaydi

## 📡 AT Komandalar (GSM protokol)

```
AT              → Modemni test qilish
AT+CMGF=1       → Text mode
AT+CSCS="GSM"   → Character set
AT+CMGS="phone" → SMS yuborish
```

Bu komandalar orqali SIM kartadagi SMS paketdan foydalanib xabar yuboriladi.

## 💡 Afzalliklar

### ✅ SMS Paketdan foydalanish
- Internet API emas (Twilio, Vonage)
- SIM karta SMS paketidan foydalanadi
- Arzon (operator paket narxlari)
- Offline ishlaydi

### ✅ To'liq nazorat
- O'z serveringiz
- Ma'lumotlar xavfsizligi
- API limitsiz
- Kengaytirish mumkin

### ✅ Profesional
- Zamonaviy dizayn
- Real-time holat
- Navbat boshqaruvi
- Statistika va tarix

## 🔧 Qo'llab-quvvatlanadigan modemlar

- **Huawei** - E3131, E173, E1550 va boshqalar
- **ZTE** - MF626, MF627, MF190 va boshqalar
- **Sierra Wireless** - MC7304, HL7588 va boshqalar
- **Yana boshqa** - USB GSM modemlar

## 📊 Test qilish

1. Modemni ulang
2. Namuna Excel faylni yuklab oling
3. Test SMS yuborib ko'ring
4. Natijalarni tarixda ko'ring

## 🎓 O'rganish

Bu loyiha orqali o'rganasiz:
- Node.js backend yaratish
- React frontend development
- SerialPort bilan ishlash
- AT komandalar (GSM protokol)
- Excel fayllar bilan ishlash
- Real-time updates
- Tailwind CSS

## 🔐 Xavfsizlik

- CORS himoyasi
- Fayl validatsiya
- Port ruxsatlari
- Ma'lumotlar sanitizatsiyasi

## 📈 Kelajak rivojlanish

- SMS shablonlari
- Rejali yuborish (scheduler)
- Ko'p SIM karta
- Telegram bot
- WhatsApp integratsiya
- Email notification
- PDF/Excel export

## 💻 Tizim talablari

**Minimal:**
- CPU: 2 core
- RAM: 2GB
- Disk: 500MB
- USB port

**Tavsiya etilgan:**
- CPU: 4 core
- RAM: 4GB
- Disk: 1GB
- USB 2.0+ port

## 🌍 Operatorlar

Barcha O'zbekiston operatorlari:
- Beeline
- Ucell
- UMS
- Uzmobile
- Perfectum Mobile

Va xalqaro operatorlar.

## 📞 Yordam

**Maslahatlar:**
- README.md - to'liq qo'llanma
- QUICK_START.md - tezkor boshlash
- EXCEL_FORMAT.md - Excel format

**Muammolar:**
- Backend terminalda xatoliklarni ko'ring
- Frontend console.log larda debugging
- Modem ulanishini tekshiring

## 🏆 Yakuniy so'z

Bu professional darajadagi SMS yuborish tizimi bo'lib, **SIM karta SMS paketidan** to'g'ridan-to'g'ri foydalanadi. Internet API ga bog'liq emas, to'liq offline ishlaydi va o'z serveringizda joylashgan.

**Muvaffaqiyatli foydalaning! 🚀📱**

---

© 2025 SMS Yuborish Tizimi | MIT License
