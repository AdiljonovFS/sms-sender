# Excel Fayl Namunasi

## To'g'ri format

Excel faylingizda quyidagi formatda ma'lumotlar bo'lishi kerak:

### Variant 1: "phone" ustuni
```
| phone         | ism    | familiya |
|---------------|--------|----------|
| +998901234567 | Ali    | Aliyev   |
| +998901234568 | Vali   | Valiyev  |
| +998901234569 | Sardor | Karimov  |
```

### Variant 2: "telefon" ustuni
```
| telefon       | ism    |
|---------------|--------|
| 998901234567  | Ali    |
| 998901234568  | Vali   |
| 998901234569  | Sardor |
```

### Variant 3: "number" yoki "raqam" ustuni
```
| number        | kompaniya    |
|---------------|--------------|
| +998901234567 | ABC kompaniya|
| +998901234568 | XYZ kompaniya|
```

## Muhim eslatmalar

1. **Birinchi ustun** - telefon raqamlar bo'lishi kerak
2. **Ustun nomlari** - `phone`, `telefon`, `number`, `raqam` (kichik yoki katta harf)
3. **Format** - `+998901234567` yoki `998901234567`
4. **Fayl formati** - `.xlsx` yoki `.xls`

## Excel yaratish (LibreOffice/Excel)

1. Yangi Excel fayl oching
2. A1 katakka: `phone` (yoki `telefon`)
3. A2 dan boshlab telefon raqamlarni kiriting
4. Faylni saqlang (.xlsx format)

## Misollar

### To'g'ri ✅
- +998901234567
- 998901234567
- +998 90 123 45 67
- 998 90 123 45 67

### Noto'g'ri ❌
- 90 123 45 67 (davlat kodi yo'q)
- +99890123456 (kamida 12 raqam)

---

**Namuna faylni yuklab olish:**

Sizga tayyor Excel namuna fayl kerakmi? Men yaratib beraman!
