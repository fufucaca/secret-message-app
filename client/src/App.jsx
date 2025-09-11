import { useState, useEffect } from "react";
// import axios from 'axios';
import api from './api/axios';

// url api 
// const API_URL = 'http://localhost:3001/messages';

const App = () => {
  // state untuk menyimpan daftar pesan
  const [messages, setMessages] = useState([]);
  // state untuk form input
  const [formData, setFormData] = useState({ name: '', text: ''});
  // state loading
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
      try {
        const response = await api.get('/messages?select=*&order=created_at.desc');
        setMessages(response.data)
      } catch (error) {
        console.error('Gagal mengambil pesan', error);
      } finally {
        setLoading(false);
      }
    };

  // mengambil data saat komponen pertama kali dimuat
  useEffect(() => {
    fetchMessages()
  }, []);

  // menangani perubahan dalam input form
  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value }));
  };

  // mengirim pesan baru 
  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.text.trim()) {
      alert('Pesan tidak boleh kosong!');
      return;
    }

    const newMessage = {
      name: formData.name.trim() || 'Anonim', // kalo nama kosong isi dengan anonim
      text: formData.text,
    };

    try {
      const response = await api.post('/messages', newMessage);
      // cek apakah server mengembalikan data yang valid ?
      if (response.data && response.data.length > 0) {
        // jika ya maka tambahkan ke state 
        setMessages(prevMessages => [response.data[0], ...prevMessages]);
      } else {
        fetchMessages();
      }

      setFormData({ name: '', text: ''});
    } catch (error) {
      console.error('Gagal mengirim pesan', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col items-center justify-center font-sans p-4">
      <div className="mb-3">
        <h1 className="text-4xl font-semibold text-center text-violet-600">Secret</h1>
        <p className="text-center text-white">Mau kirim uneg-uneg ? boleeeeeh</p>
      </div>
      <div className="w-full max-w-md bg-transparent border border-gray-500 rounded-2xl shadow-lg p-6 md:p-8">

        {/* Form mengirim pesan */}
        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <input 
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Nama lu (Opsional)"
          className="w-full p-3 bg-gray-800 text-white border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500" 
          />
          <textarea 
          name="text"
          value={formData.text}
          onChange={handleInputChange}
          placeholder="Ketik pesan lu di sini..."
          rows="4"
          className="w-full p-3 bg-gray-800 text-white border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <button
          type="submit"
          className="w-full bg-[#8B5CF6] text-white p-3 rounded-lg font-semibold hover:bg-violet-600 transition-colors">
            Kirim
          </button>
        </form>

        {/* Daftar Pesan */}
        <div className="space-y-4 max-h-36 overflow-y-auto pr-2">
          {loading ? (
            <p className="text-gray-400 text-center">Memuat Pesan...</p>
          ) : (
            messages.map(msg => (
              <div key={msg.id} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <p className="font-bold text-violet-400">{msg.name}</p>
                <p className="text-white mt-1">{msg.text}</p>
              </div>
            ))
          )} 
        </div>
        <h2 className="text-center text-white mt-4">app ini dibuat oleh orang gabut</h2>
      </div>
    </div>
  );
}

export default App;