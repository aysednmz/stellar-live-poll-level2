import React, { useState } from 'react';
import { requestAccess } from '@stellar/freighter-api';

function App() {
  const [address, setAddress] = useState('');

  const baglan = async () => {
    try {
      // Güncel kütüphanede requestAccess() hem izin ister hem de adresi verir
      const result = await requestAccess();
      
      // Kütüphane bazen direkt metin (adres), bazen de obje dönebilir. Garantili yakalama:
      const finalAddress = typeof result === 'string' ? result : (result.publicKey || result.address || "Adres formatı farklı döndü");
      
      setAddress(finalAddress);
    } catch (error) {
      console.error("HATA DETAYI:", error);
      alert("Bağlantı başarısız oldu. Konsolu kontrol edin.");
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <h2>Stellar Canlı Anket (Level 2) 🚀</h2>
      
      {!address ? (
        <button onClick={baglan} style={{ padding: '12px 24px', fontSize: '18px', cursor: 'pointer', backgroundColor: '#e0e0e0', border: '1px solid #ccc', borderRadius: '5px' }}>
          Cüzdanı Bağla
        </button>
      ) : (
        <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#e8f5e9', borderRadius: '8px', display: 'inline-block', border: '1px solid #4caf50' }}>
          <h3 style={{ color: '#2e7d32', margin: '0 0 10px 0' }}>✅ Bağlantı Başarılı!</h3>
          <p style={{ margin: '0', wordBreak: 'break-all', fontWeight: 'bold', color: '#333' }}>{address}</p>
        </div>
      )}
    </div>
  );
}

export default App;