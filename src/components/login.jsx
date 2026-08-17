import React, { useState } from 'react';

function Login({ girisYap }) {
  const [kadi, setKadi] = useState("");
  const [sifre, setSifre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (kadi === "" || sifre === "") {
      alert("Lütfen kullanıcı adı ve şifreyi giriniz!");
      return;
    }
    girisYap(kadi, sifre);
  };

  return (
    <div style={{
      position: 'fixed', /* Sayfadan bağımsız hale getirir */
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundColor: '#f3e5f5', // Arka plan açık mor
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      zIndex: 9999 /* Her şeyin üstünde dursun */
    }}>
      <div style={{
        background: 'white', 
        padding: '50px 40px', 
        borderRadius: '20px', 
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
        textAlign: 'center',
        width: '320px',
        border: '1px solid #e1bee7'
      }}>
        {/* SÜSLÜ BAŞLIK KISMI */}
        <h2 style={{
          color: '#4a148c',
          margin: '0 0 10px 0',
          fontSize: '24px',
          fontWeight: 'bold',
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}>
          GRATİS
        </h2>
        <h4 style={{
          color: '#7c43bd',
          margin: '0 0 20px 0',
          fontWeight: '300',
          borderBottom: '2px solid #f3e5f5',
          paddingBottom: '15px'
        }}>
          Kozmetik & Makyaj
        </h4>

        {/* ORTALANMIŞ FORM KISMI */}
        <form onSubmit={handleSubmit} style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px'
        }}>
          <input 
            type="text" 
            placeholder="Kullanıcı Adı" 
            value={kadi}
            onChange={(e) => setKadi(e.target.value)}
            style={{
              padding: '12px', 
              border:'1px solid #ce93d8', 
              borderRadius:'8px',
              outline: 'none',
              background: '#fafafa',
              fontSize: '14px'
            }}
          />
          <input 
            type="password" 
            placeholder="Şifre" 
            value={sifre}
            onChange={(e) => setSifre(e.target.value)}
            style={{
              padding: '12px', 
              border:'1px solid #ce93d8', 
              borderRadius:'8px',
              outline: 'none',
              background: '#fafafa',
              fontSize: '14px'
            }}
          />
          <button 
            type="submit" 
            style={{
              marginTop: '10px',
              padding: '12px', 
              background: 'linear-gradient(45deg, #6a1b9a, #8e24aa)',
              color: 'white', 
              border: 'none', 
              borderRadius: '25px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s'
            }}>
            GİRİŞ YAP
          </button>
        </form>
        
        <p style={{marginTop:'25px', fontSize:'12px', color:'#888'}}>
          Test Kullanıcısı: <b>dursun</b> / Şifre: <b>123</b>
        </p>
      </div>
    </div>
  );
}

export default Login;