import React, { useState } from "react";
import "../../App.css";

function Maiin() {
  const [pionki, setPionki] = useState({
    KrolBialy: { x: 0, y: 2, symbol: "♔", kolor: "bialy" },
    KrolCzarny: { x: 4, y: 2, symbol: "♚", kolor: "czarny" },
    BialaDama1: { x: 0, y: 0, symbol: "♕", kolor: "bialy" },
    BialaDama2: { x: 0, y: 1, symbol: "♕", kolor: "bialy" },
    BialaDama3: { x: 0, y: 3, symbol: "♕", kolor: "bialy" },
    BialaDama4: { x: 0, y: 4, symbol: "♕", kolor: "bialy" },
    CzarnaDama1: { x: 4, y: 0, symbol: "♛", kolor: "czarny" },
    CzarnaDama2: { x: 4, y: 1, symbol: "♛", kolor: "czarny" },
    CzarnaDama3: { x: 4, y: 3, symbol: "♛", kolor: "czarny" },
    CzarnaDama4: { x: 4, y: 4, symbol: "♛", kolor: "czarny" }
  });

  const [turaBiala, setTuraBiala] = useState(true);

  function poleZajete(x, y) {
    return Object.values(pionki).some(p => p.x === x && p.y === y);
  }

  function losujRuch() {
  const aktualneKolor = turaBiala ? "bialy" : "czarny";
  const pionkiDoRuchu = Object.entries(pionki).filter(([_, p]) => p.kolor === aktualneKolor);
  if (pionkiDoRuchu.length === 0) return;

  const losowyPionekIndex = Math.floor(Math.random() * pionkiDoRuchu.length);
  const [klucz, pionek] = pionkiDoRuchu[losowyPionekIndex];

  const kierunki = [
    { dx: 1, dy: 0 },
    { dx: -1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: 0, dy: -1 }
  ];

  const mozliweRuchy = kierunki
    .map(k => ({ x: pionek.x + k.dx, y: pionek.y + k.dy }))
    .filter(pos => pos.x >= 0 && pos.x <= 4 && pos.y >= 0 && pos.y <= 4)
    .filter(pos => !poleZajete(pos.x, pos.y));

  if (mozliweRuchy.length === 0) return;

  const nowaPozycja = mozliweRuchy[Math.floor(Math.random() * mozliweRuchy.length)];

  setPionki(prev => ({
    ...prev,
    [klucz]: { ...prev[klucz], x: nowaPozycja.x, y: nowaPozycja.y }
  }));

  setTuraBiala(prev => !prev);
}


  function renderCell(x, y) {
    for (let key in pionki) {
      const p = pionki[key];
      if (p.x === x && p.y === y) return p.symbol;
    }
    return "";
  }

  return (
    <div>
      <div className="main">
        <table>
          <tbody>
            {[0,1,2,3,4].map(x => (
              <tr key={x}>
                {[0,1,2,3,4].map(y => (
                  <td key={y} style={{ width: "40px", height: "40px", textAlign: "center", fontSize: "24px", border: "1px solid black" }}>
                    {renderCell(x, y)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <br />

      <div className="main">
        <button onClick={losujRuch} className="btn">Ruch</button>
      </div>
    </div>
  );
}

export default Maiin;
