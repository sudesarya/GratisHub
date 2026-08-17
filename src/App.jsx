import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Urun from './components/Urun';
import Login from './components/Login';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [para, setPara] = useState(5000);
  const [sepet, setSepet] = useState([]);
  const [urunler, setUrunler] = useState([]);
  const [toplamTutar, setToplamTutar] = useState(0);
  const [siparisOnaylandi, setSiparisOnaylandi] = useState(false);

  const verileriGetir = () => {
    axios.get("http://localhost:3001/urunler").then(res => setUrunler(res.data));
    axios.get("http://localhost:3001/sepet").then(res => setSepet(res.data));
  };

  useEffect(() => {
    verileriGetir();
  }, []);

  useEffect(() => {
    const toplam = sepet.reduce((acc, item) => {
      return acc + (item.adet * item.fiyat);
    }, 0);
    setToplamTutar(toplam);
  }, [sepet]);

  const toplamAdet = sepet.reduce((acc, item) => acc + item.adet, 0);

  const logKaydet = (userId, islem) => {
    axios.post("http://localhost:3001/entries", {
      userId: userId,
      islem: islem,
      zaman: new Date().toLocaleString()
    });
  };

  const handleLogin = (kadi, sifre) => {
    axios.get(`http://localhost:3001/users?username=${kadi}&password=${sifre}`)
      .then(res => {
        if (res.data.length > 0) {
          const user = res.data[0];
          setCurrentUser(user);
          logKaydet(user.id, "Sisteme Giriş Yaptı");
        } else {
          alert("Hatalı kullanıcı adı veya şifre!");
        }
      });
  };

  const handleLogout = () => {
    logKaydet(currentUser.id, "Sistemden Çıkış Yaptı");
    setCurrentUser(null);
    setSepet([]);
    setToplamTutar(0);
    setSiparisOnaylandi(false);
  };

  const sepetiSifirla = () => {
    sepet.forEach(item => {
        axios.delete(`http://localhost:3001/sepet/${item.id}`);
    });
    setSepet([]);
    setToplamTutar(0);
    verileriGetir();
  };

  const sepetiOnayla = () => {
    setSiparisOnaylandi(true);
    logKaydet(currentUser.id, `Sipariş Oluşturuldu. Tutar: ${toplamTutar} TL`);
  };

  const menuyeDon = () => {
    setSiparisOnaylandi(false);
    sepetiSifirla();
  };

  if (!currentUser) {
    return <Login girisYap={handleLogin} />;
  }

  // --- SİPARİŞ ONAYLANDI EKRANI (YENİLENDİ: Giriş ekranı gibi ortalı) ---
  if (siparisOnaylandi) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: '#f3e5f5', // Giriş ekranıyla uyumlu mor arka plan
        zIndex: 9999,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}>
        <div style={{
          background: 'white', 
          padding: '40px', 
          borderRadius: '20px', 
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
          textAlign: 'center',
          width: '350px',
          border: '1px solid #e1bee7'
        }}>
          <h1 style={{fontSize: '50px', margin: '0 0 10px 0'}}>✅</h1>
          <h2 style={{color: '#2e7d32', margin: '0 0 20px 0', fontSize:'22px'}}>Siparişiniz Alındı!</h2>
          
          <div style={{
            background: '#fafafa', 
            padding: '15px', 
            borderRadius: '10px', 
            marginBottom: '25px',
            border: '1px solid #eee',
            textAlign: 'left'
          }}>
            <h4 style={{margin:'0 0 10px 0', color:'#4a148c', borderBottom:'1px solid #eee', paddingBottom:'5px'}}>Sipariş Özeti</h4>
            <div style={{maxHeight:'150px', overflowY:'auto'}}>
              {sepet.map(item => (
                <div key={item.id} style={{display:'flex', justifyContent:'space-between', fontSize:'13px', marginBottom:'5px', color:'#555'}}>
                  <span>{item.baslik} (x{item.adet})</span>
                  <span>{item.adet * item.fiyat} TL</span>
                </div>
              ))}
            </div>
            <hr style={{margin:'10px 0', border:'none', borderTop:'1px dashed #ccc'}} />
            <h3 style={{textAlign:'right', color:'#2e7d32', margin:0}}>Toplam: {toplamTutar} TL</h3>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
            <button onClick={menuyeDon} style={{
              padding: '12px', 
              background: '#6a1b9a', 
              color: 'white', 
              border: 'none', 
              borderRadius: '25px', 
              cursor: 'pointer', 
              fontSize: '15px',
              fontWeight: 'bold'
            }}>
              Menüye Dön (Yeni Sipariş)
            </button>
            
            <button onClick={handleLogout} style={{
              padding: '12px', 
              background: 'white', 
              color: '#c62828', 
              border: '1px solid #c62828', 
              borderRadius: '25px', 
              cursor: 'pointer', 
              fontSize: '15px',
              fontWeight: 'bold'
            }}>
              Çıkış Yap
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- NORMAL EKRAN ---
  return (
    <div className="App">
      <div style={{background: '#f3e5f5', padding: '10px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #e1bee7'}}>
        <span style={{fontWeight:'bold', color:'#4a148c', fontSize:'18px'}}>GRATIS ONLINE</span>
        <div style={{fontSize:'14px'}}>
          <span style={{color:'#6a1b9a'}}>Hoşgeldin, <b>{currentUser.name}</b></span>
          <button onClick={handleLogout} style={{marginLeft:'15px', cursor:'pointer', color:'#d32f2f', border:'1px solid #d32f2f', background:'white', padding:'2px 8px', borderRadius:'4px'}}>Çıkış</button>
        </div>
      </div>

      <Header toplamPara={para} harcanan={toplamTutar} />

      <div className="container products-container" style={{paddingBottom: '100px'}}>
        {urunler.map(urun => (
          <Urun 
            key={urun.id} 
            urun={urun} 
            sepet={sepet}
            sepetiGuncelle={verileriGetir} 
            toplamPara={para}
            harcanan={toplamTutar}
          />
        ))}
      </div>

      {toplamTutar > 0 && (
        <div style={{
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          width: '100%', 
          height: '70px', 
          background: 'white', 
          borderTop: '4px solid #ab47bc', 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
          boxShadow: '0 -4px 10px rgba(0,0,0,0.1)',
          zIndex: 1000
        }}>
          <div style={{display:'flex', flexDirection:'column'}}>
             <span style={{color:'#7b1fa2', fontWeight:'bold', fontSize:'18px'}}>
               {toplamTutar} TL
             </span>
             <span style={{fontSize:'12px', color:'#666'}}>
               Sepetinizde <b>{toplamAdet}</b> parça ürün var.
             </span>
          </div>
          
          <div style={{display:'flex', gap:'10px'}}>
             <button onClick={sepetiSifirla} style={{
               padding: '8px 15px', background: '#ef5350', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight:'bold'
             }}>
               Sil
             </button>
             <button onClick={sepetiOnayla} style={{
               padding: '10px 20px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight:'bold', fontSize:'15px', display:'flex', alignItems:'center', gap:'5px'
             }}>
               Sepeti Onayla 
             </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;