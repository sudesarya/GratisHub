import React from 'react';
import { paraFormat } from '../helper';

function Header({ toplamPara, harcanan }) {
  return (
    <div className="header">
      {/* Harcanabilir bütçeyi gösterir */}
      <div className="money-bar">
        Harcayacak <span>{paraFormat(toplamPara - harcanan)} TL</span> paranız var!
      </div>
      
      {/* CSS ile biraz süsleme (Header.css varsa oradan da çeker) */}
      <style>{`
        .header {
          background: linear-gradient(to bottom, #f3e5f5, #fff);
          padding: 20px;
          text-align: center;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .money-bar {
          font-size: 24px;
          font-weight: bold;
          color: #4a148c;
        }
        .money-bar span {
          color: #2e7d32; /* Para miktarı yeşil olsun */
          font-size: 30px;
        }
      `}</style>
    </div>
  );
}

export default Header;