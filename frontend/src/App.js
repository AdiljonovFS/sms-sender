import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FiSend, 
  FiUpload, 
  FiRefreshCw, 
  FiWifi, 
  FiWifiOff,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiTrash2
} from 'react-icons/fi';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [activeTab, setActiveTab] = useState('single');
  const [modemConnected, setModemConnected] = useState(false);
  const [ports, setPorts] = useState([]);
  const [selectedPort, setSelectedPort] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Single SMS
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  
  // Bulk SMS
  const [bulkMessage, setBulkMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  
  // Queue and History
  const [queue, setQueue] = useState([]);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ processing: false, queueLength: 0 });

  // Portlarni yuklash
  useEffect(() => {
    loadPorts();
    checkModemStatus();
    const interval = setInterval(() => {
      checkModemStatus();
      loadQueue();
      loadHistory();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadPorts = async () => {
    try {
      const response = await axios.get(`${API_URL}/ports`);
      setPorts(response.data.ports);
    } catch (error) {
      console.error('Portlarni yuklashda xatolik:', error);
    }
  };

  const checkModemStatus = async () => {
    try {
      const response = await axios.get(`${API_URL}/modem-status`);
      setModemConnected(response.data.connected);
      setStats({
        processing: response.data.processing,
        queueLength: response.data.queueLength
      });
    } catch (error) {
      console.error('Modem holatini tekshirishda xatolik:', error);
    }
  };

  const connectModem = async () => {
    if (!selectedPort) {
      alert('Port tanlang!');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/connect`, { port: selectedPort });
      if (response.data.success) {
        setModemConnected(true);
        alert('Modem muvaffaqiyatli ulandi!');
      }
    } catch (error) {
      alert('Modemga ulanishda xatolik: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const autoDetectModem = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auto-detect`);
      if (response.data.success) {
        setModemConnected(true);
        setSelectedPort(response.data.port);
        alert(`Modem topildi va ulandi!\nPort: ${response.data.port}`);
        await loadPorts();
      }
    } catch (error) {
      alert('Modem topilmadi: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const sendSingleSMS = async () => {
    if (!phone || !message) {
      alert('Telefon raqam va xabarni kiriting!');
      return;
    }

    if (!modemConnected) {
      alert('Avval modemni ulang!');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/send-sms`, { phone, message });
      if (response.data.success) {
        alert('SMS navbatga qo\'shildi!');
        setPhone('');
        setMessage('');
        loadQueue();
      }
    } catch (error) {
      alert('Xatolik: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const uploadExcel = async () => {
    if (!selectedFile || !bulkMessage) {
      alert('Excel fayl va xabarni kiriting!');
      return;
    }

    if (!modemConnected) {
      alert('Avval modemni ulang!');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('message', bulkMessage);

    try {
      const response = await axios.post(`${API_URL}/upload-excel`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (response.data.success) {
        alert(`${response.data.count} ta SMS navbatga qo'shildi!`);
        setSelectedFile(null);
        setBulkMessage('');
        loadQueue();
      }
    } catch (error) {
      alert('Xatolik: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const loadQueue = async () => {
    try {
      const response = await axios.get(`${API_URL}/sms-queue`);
      setQueue(response.data.queue);
    } catch (error) {
      console.error('Navbatni yuklashda xatolik:', error);
    }
  };

  const loadHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/sms-history`);
      setHistory(response.data.history);
    } catch (error) {
      console.error('Tarixni yuklashda xatolik:', error);
    }
  };

  const clearQueue = async () => {
    if (!window.confirm('Navbatni tozalashga ishonchingiz komilmi?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/clear-queue`);
      alert('Navbat tozalandi!');
      loadQueue();
    } catch (error) {
      alert('Xatolik: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-xl">
                <FiSend className="text-white text-2xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">SMS Yuborish Tizimi</h1>
                <p className="text-sm text-gray-500">SIM karta orqali avtomatik SMS</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                modemConnected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {modemConnected ? <FiWifi /> : <FiWifiOff />}
                <span className="font-medium">
                  {modemConnected ? 'Ulangan' : 'Ulanmagan'}
                </span>
              </div>
              
              {stats.processing && (
                <div className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg">
                  <FiRefreshCw className="animate-spin" />
                  <span className="font-medium">Yuborilmoqda...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Features */}
          <div className="lg:col-span-2 space-y-6">
            {/* Modem Connection Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Modemga Ulanish</h2>
              
              <div className="mb-4">
                <button
                  onClick={autoDetectModem}
                  disabled={modemConnected || loading}
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 mb-2"
                >
                  <FiRefreshCw className={loading ? 'animate-spin' : ''} />
                  <span>🔍 Modemni Avtomatik Topish</span>
                </button>
                <p className="text-xs text-gray-500 text-center">
                  Tizim avtomatik ravishda modemni topadi va ulanadi
                </p>
              </div>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">yoki manual tanlang</span>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <select
                  value={selectedPort}
                  onChange={(e) => setSelectedPort(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={modemConnected}
                >
                  <option value="">Port tanlang</option>
                  {ports.map((port) => (
                    <option key={port.path} value={port.path}>
                      {port.path} {port.manufacturer && `- ${port.manufacturer}`}
                    </option>
                  ))}
                </select>
                
                <button
                  onClick={connectModem}
                  disabled={modemConnected || loading}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <FiWifi />
                  <span>{modemConnected ? 'Ulangan' : 'Ulash'}</span>
                </button>
                
                <button
                  onClick={loadPorts}
                  className="px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 flex items-center"
                >
                  <FiRefreshCw />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-lg">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-1 p-4">
                  <button
                    onClick={() => setActiveTab('single')}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                      activeTab === 'single'
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <FiSend />
                      <span>Bitta SMS</span>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('bulk')}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                      activeTab === 'bulk'
                        ? 'bg-blue-500 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <FiUpload />
                      <span>Ommaviy SMS</span>
                    </div>
                  </button>
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'single' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefon Raqam
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+998901234567"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Xabar Matni
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="SMS matnini kiriting..."
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        Belgilar: {message.length} / 160
                      </p>
                    </div>
                    
                    <button
                      onClick={sendSingleSMS}
                      disabled={loading || !modemConnected}
                      className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      <FiSend />
                      <span>SMS Yuborish</span>
                    </button>
                  </div>
                )}

                {activeTab === 'bulk' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Excel Fayl (Telefon raqamlar bilan)
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                        <input
                          type="file"
                          accept=".xlsx,.xls"
                          onChange={(e) => setSelectedFile(e.target.files[0])}
                          className="hidden"
                          id="file-upload"
                        />
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <FiUpload className="mx-auto text-4xl text-gray-400 mb-2" />
                          <p className="text-sm text-gray-600">
                            {selectedFile ? selectedFile.name : 'Excel faylni tanlang'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            XLSX yoki XLS format
                          </p>
                        </label>
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        <strong>Format:</strong> Birinchi ustunda telefon raqamlar bo'lishi kerak. Ustun nomi: phone, telefon, number yoki raqam
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Xabar Matni
                      </label>
                      <textarea
                        value={bulkMessage}
                        onChange={(e) => setBulkMessage(e.target.value)}
                        placeholder="Barcha uchun SMS matnini kiriting..."
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        Belgilar: {bulkMessage.length} / 160
                      </p>
                    </div>
                    
                    <button
                      onClick={uploadExcel}
                      disabled={loading || !modemConnected}
                      className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-medium rounded-lg hover:from-purple-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      <FiUpload />
                      <span>Excel Yuklash va Yuborish</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* SMS History */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">SMS Tarixi</h2>
                <button
                  onClick={loadHistory}
                  className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 flex items-center space-x-2"
                >
                  <FiRefreshCw />
                  <span>Yangilash</span>
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telefon</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Xabar</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vaqt</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {history.slice(-10).reverse().map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          {item.success ? (
                            <FiCheckCircle className="text-green-500 text-xl" />
                          ) : (
                            <FiXCircle className="text-red-500 text-xl" />
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">{item.phone}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">
                          {item.message}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {new Date(item.sentAt).toLocaleString('uz-UZ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {history.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Hali SMS yuborilmagan
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Queue */}
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Statistika</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Navbatda:</span>
                  <span className="text-2xl font-bold">{queue.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Yuborilgan:</span>
                  <span className="text-2xl font-bold">{history.filter(h => h.success).length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Xatolik:</span>
                  <span className="text-2xl font-bold">{history.filter(h => !h.success).length}</span>
                </div>
              </div>
            </div>

            {/* Queue Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Navbat</h2>
                {queue.length > 0 && (
                  <button
                    onClick={clearQueue}
                    className="px-3 py-2 bg-red-100 text-red-600 font-medium rounded-lg hover:bg-red-200 flex items-center space-x-1 text-sm"
                  >
                    <FiTrash2 />
                    <span>Tozalash</span>
                  </button>
                )}
              </div>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {queue.map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-start space-x-2">
                      <FiClock className="text-blue-500 mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{item.phone}</p>
                        <p className="text-xs text-gray-600 truncate">{item.message}</p>
                        <p className="text-xs text-gray-400 mt-1">
                          {new Date(item.addedAt).toLocaleTimeString('uz-UZ')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {queue.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Navbat bo'sh
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            SMS Yuborish Tizimi © 2025 - SIM karta orqali avtomatik SMS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;