import React from 'react';
import axios from 'axios';
import { paraFormat } from '../helper';

function Urun({ urun, sepet, sepetiGuncelle, toplamPara, harcanan }) {

  const sepettekiUrun = sepet.find(item => String(item.id) === String(urun.id));
  const sepetAdeti = sepettekiUrun ? sepettekiUrun.adet : 0;

  // --- SEPETE EKLE ---
  const satinAl = () => {
    if (harcanan + urun.fiyat > toplamPara) {
       alert("Paranız yetersiz!");
       return;
    }

    if (sepettekiUrun) {
      axios.put(`http://localhost:3001/sepet/${sepettekiUrun.id}`, {
        ...sepettekiUrun,
        adet: sepettekiUrun.adet + 1
      }).then(sepetiGuncelle);
    } else {
      axios.post("http://localhost:3001/sepet", {
        id: urun.id,
        baslik: urun.baslik,
        fiyat: urun.fiyat,
        resim: urun.resim,
        adet: 1
      }).then(sepetiGuncelle);
    }
  };

  // --- AZALT ---
  const azalt = () => {
    if (!sepettekiUrun) return;

    if (sepettekiUrun.adet > 1) {
      axios.put(`http://localhost:3001/sepet/${sepettekiUrun.id}`, {
        ...sepettekiUrun,
        adet: sepettekiUrun.adet - 1
      }).then(sepetiGuncelle);
    } else {
      axios.delete(`http://localhost:3001/sepet/${sepettekiUrun.id}`)
           .then(sepetiGuncelle);
    }
  };

  return (
    <div className="product">
      <img src={urun.resim} alt={urun.baslik} />
      <h6>{urun.baslik}</h6>
      
      {/* İŞTE DÜZELTTİĞİMİZ YER: $ gitti, TL geldi */}
      <div className="price">{paraFormat(urun.fiyat)} TL</div>
      
      <div className="actions">
        <button className="sell-btn" disabled={!sepettekiUrun} onClick={azalt}>
          Azalt
        </button>
        
        <span className="amount">{sepetAdeti}</span>
        
        <button className="buy-btn" disabled={harcanan + urun.fiyat > toplamPara} onClick={satinAl}>
          Sepete Ekle
        </button>
      </div>
    </div>
  );
}

export default Urun;