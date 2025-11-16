const express = require('express');
const cors = require('cors');
const multer = require('multer');
const XLSX = require('xlsx');
const { SerialPort } = require('serialport');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = './uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// SMS queue
let smsQueue = [];
let smsHistory = [];
let isProcessing = false;

// Modem configuration
let modemPort = null;
let modemConnected = false;
let currentPortPath = null;

// AT komandalar orqali SMS yuborish funksiyasi
async function sendATCommand(command, timeout = 5000) {
  return new Promise((resolve, reject) => {
    if (!modemPort || !modemConnected) {
      reject(new Error('Modem ulanmagan'));
      return;
    }

    let response = '';
    const timer = setTimeout(() => {
      reject(new Error('Timeout'));
    }, timeout);

    const dataHandler = (data) => {
      response += data.toString();
      if (response.includes('OK') || response.includes('ERROR')) {
        clearTimeout(timer);
        modemPort.removeListener('data', dataHandler);
        resolve(response);
      }
    };

    modemPort.on('data', dataHandler);
    modemPort.write(command + '\r\n', (err) => {
      if (err) {
        clearTimeout(timer);
        reject(err);
      }
    });
  });
}

// SMS yuborish funksiyasi
async function sendSMS(phoneNumber, message) {
  try {
    console.log(`SMS yuborilmoqda: ${phoneNumber}`);
    
    // Text mode ga o'tkazish
    await sendATCommand('AT+CMGF=1');
    
    // SMS jo'natish
    await sendATCommand(`AT+CMGS="${phoneNumber}"`);
    
    // Xabar matni
    await sendATCommand(message + String.fromCharCode(26)); // Ctrl+Z
    
    console.log(`SMS muvaffaqiyatli yuborildi: ${phoneNumber}`);
    return { success: true, phone: phoneNumber };
  } catch (error) {
    console.error(`SMS yuborishda xatolik: ${phoneNumber}`, error);
    return { success: false, phone: phoneNumber, error: error.message };
  }
}

// Modemni test qilish
async function testModem(portPath) {
  return new Promise((resolve) => {
    console.log(`Port tekshirilmoqda: ${portPath}`);
    
    try {
      const testPort = new SerialPort({
        path: portPath,
        baudRate: 115200,
        autoOpen: false
      });

      testPort.open((err) => {
        if (err) {
          console.log(`❌ ${portPath} ochilmadi: ${err.message}`);
          resolve(false);
          return;
        }

        let response = '';
        const timeout = setTimeout(() => {
          testPort.close();
          resolve(false);
        }, 3000);

        testPort.on('data', (data) => {
          response += data.toString();
          if (response.includes('OK')) {
            clearTimeout(timeout);
            testPort.close();
            console.log(`✅ ${portPath} - Modem topildi!`);
            resolve(true);
          }
        });

        testPort.write('AT\r\n', (err) => {
          if (err) {
            clearTimeout(timeout);
            testPort.close();
            resolve(false);
          }
        });
      });
    } catch (error) {
      console.log(`❌ ${portPath} xato: ${error.message}`);
      resolve(false);
    }
  });
}

// Modem portini avtomatik topish
async function findModemPort() {
  try {
    console.log('\n🔍 Modem qidirilmoqda...\n');
    const ports = await SerialPort.list();
    
    console.log(`Jami ${ports.length} ta port topildi:`);
    ports.forEach(port => {
      console.log(`  - ${port.path} ${port.manufacturer ? `(${port.manufacturer})` : ''}`);
    });
    console.log('');

    // Har bir portni sinash
    for (const port of ports) {
      const isModem = await testModem(port.path);
      if (isModem) {
        return port.path;
      }
    }

    return null;
  } catch (error) {
    console.error('Portlarni qidirishda xatolik:', error);
    return null;
  }
}

// Modemga ulanish
async function connectModem(portName) {
  try {
    console.log(`\n📡 Modemga ulanish: ${portName}\n`);
    
    modemPort = new SerialPort({
      path: portName,
      baudRate: 115200
    });

    return new Promise((resolve) => {
      modemPort.on('open', async () => {
        console.log('✅ Modem ulandi');
        modemConnected = true;
        currentPortPath = portName;
        
        // Modemni sozlash
        try {
          console.log('Modem sozlanmoqda...');
          await sendATCommand('AT'); // Test
          console.log('  ✓ AT - OK');
          
          await sendATCommand('AT+CMGF=1'); // Text mode
          console.log('  ✓ Text mode - OK');
          
          await sendATCommand('AT+CSCS="GSM"'); // Character set
          console.log('  ✓ Character set - OK');
          
          console.log('✅ Modem tayyor!\n');
          resolve(true);
        } catch (err) {
          console.error('❌ Modem sozlashda xatolik:', err.message);
          resolve(false);
        }
      });

      modemPort.on('error', (err) => {
        console.error('❌ Modem xatoligi:', err.message);
        modemConnected = false;
        resolve(false);
      });

      modemPort.on('close', () => {
        console.log('🔌 Modem uzildi');
        modemConnected = false;
      });
    });
  } catch (error) {
    console.error('❌ Modemga ulanishda xatolik:', error.message);
    return false;
  }
}

// SMS navbatini qayta ishlash
async function processSMSQueue() {
  if (isProcessing || smsQueue.length === 0) {
    return;
  }

  isProcessing = true;

  while (smsQueue.length > 0) {
    const sms = smsQueue[0];
    
    const result = await sendSMS(sms.phone, sms.message);
    
    smsHistory.push({
      ...sms,
      ...result,
      sentAt: new Date().toISOString()
    });

    smsQueue.shift();
    
    // Har bir SMS orasida 2 soniya kutish
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  isProcessing = false;
}

// API Endpoints

// Mavjud portlarni ko'rsatish (batafsil)
app.get('/api/ports', async (req, res) => {
  try {
    const ports = await SerialPort.list();
    
    const detailedPorts = ports.map(p => ({
      path: p.path,
      manufacturer: p.manufacturer || 'Noma\'lum',
      vendorId: p.vendorId,
      productId: p.productId,
      serialNumber: p.serialNumber
    }));
    
    res.json({ 
      success: true, 
      ports: detailedPorts,
      total: ports.length
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Modemni avtomatik topish
app.post('/api/auto-detect', async (req, res) => {
  try {
    const modemPath = await findModemPort();
    
    if (modemPath) {
      const connected = await connectModem(modemPath);
      
      if (connected) {
        res.json({ 
          success: true, 
          message: 'Modem topildi va ulandi',
          port: modemPath
        });
      } else {
        res.status(500).json({ 
          success: false, 
          error: 'Modem topildi lekin ulanib bo\'lmadi'
        });
      }
    } else {
      res.status(404).json({ 
        success: false, 
        error: 'Modem topilmadi. USB kabelni tekshiring.'
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Modemga ulanish (manual)
app.post('/api/connect', async (req, res) => {
  const { port } = req.body;
  
  if (!port) {
    return res.status(400).json({ success: false, error: 'Port ko\'rsatilmagan' });
  }

  const connected = await connectModem(port);
  
  if (connected) {
    res.json({ success: true, message: 'Modem ulandi', port: port });
  } else {
    res.status(500).json({ success: false, error: 'Modemga ulanib bo\'lmadi' });
  }
});

// Modem holatini tekshirish
app.get('/api/modem-status', (req, res) => {
  res.json({ 
    connected: modemConnected,
    port: currentPortPath,
    queueLength: smsQueue.length,
    processing: isProcessing,
    historyCount: smsHistory.length
  });
});

// Bitta SMS yuborish
app.post('/api/send-sms', async (req, res) => {
  const { phone, message } = req.body;

  if (!phone || !message) {
    return res.status(400).json({ success: false, error: 'Telefon va xabar majburiy' });
  }

  if (!modemConnected) {
    return res.status(400).json({ success: false, error: 'Modem ulanmagan' });
  }

  smsQueue.push({
    phone: phone,
    message: message,
    addedAt: new Date().toISOString()
  });

  // Navbatni qayta ishlashni boshlash
  processSMSQueue();

  res.json({ success: true, message: 'SMS navbatga qo\'shildi' });
});

// Excel fayldan SMS yuborish
app.post('/api/upload-excel', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Fayl yuklanmagan' });
    }

    if (!modemConnected) {
      return res.status(400).json({ success: false, error: 'Modem ulanmagan' });
    }

    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, error: 'Xabar matni majburiy' });
    }

    // Excel faylni o'qish
    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    let addedCount = 0;

    // Har bir qatordan telefon raqamini olish
    data.forEach((row) => {
      // Telefon ustunini topish (phone, telefon, Phone, Telefon, number, raqam)
      const phone = row.phone || row.telefon || row.Phone || row.Telefon || 
                    row.number || row.raqam || row.Number || row.Raqam ||
                    Object.values(row)[0]; // Birinchi ustun

      if (phone) {
        smsQueue.push({
          phone: String(phone).trim(),
          message: message,
          addedAt: new Date().toISOString()
        });
        addedCount++;
      }
    });

    // Faylni o'chirish
    fs.unlinkSync(req.file.path);

    // Navbatni qayta ishlashni boshlash
    processSMSQueue();

    res.json({ 
      success: true, 
      message: `${addedCount} ta SMS navbatga qo'shildi`,
      count: addedCount
    });

  } catch (error) {
    console.error('Excel yuklashda xatolik:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// SMS tarixini ko'rish
app.get('/api/sms-history', (req, res) => {
  res.json({ 
    success: true, 
    history: smsHistory,
    total: smsHistory.length
  });
});

// Navbatni ko'rish
app.get('/api/sms-queue', (req, res) => {
  res.json({ 
    success: true, 
    queue: smsQueue,
    total: smsQueue.length
  });
});

// Navbatni tozalash
app.delete('/api/clear-queue', (req, res) => {
  smsQueue = [];
  res.json({ success: true, message: 'Navbat tozalandi' });
});

// Server ishga tushganda modemni avtomatik topish
async function initializeModem() {
  console.log('\n' + '='.repeat(50));
  console.log('SMS SENDER - Server ishga tushmoqda');
  console.log('='.repeat(50) + '\n');
  
  const modemPath = await findModemPort();
  
  if (modemPath) {
    await connectModem(modemPath);
  } else {
    console.log('⚠️  Modem topilmadi. Keyinroq manual ulanishingiz mumkin.\n');
  }
}

// Server ishga tushirish
app.listen(PORT, async () => {
  console.log(`\n🚀 Server ${PORT} portda ishlamoqda\n`);
  await initializeModem();
});