import React, { useState, useRef } from "react";
import dodaj from './Dodaj.js';

function Zakupy() {
  const [produkty, setProdukty] = useState([]); 
  const [nowyProdukt, setNowyProdukt] = useState(""); 
  const [licznik, setLicznik] = useState(0);
  const [wszystkielicznik, setWszystkieLicznik] = useState(0);
  const przekreslone = useRef(null);
  const przycisk = useRef(null);
  const naglowek = useRef(null);

  function checkbox(e) {
        if (e.target.checked) {
            przekreslone.current.className = "line-through text-gray-400";
            setLicznik(licznik+1);
        } else {
            przekreslone.current.className = "text-white";
            setLicznik(licznik-1);
        }
   }

   function usun(index) {
        const nowaLista = [...produkty];
        nowaLista.splice(index, 1);
        setProdukty(nowaLista);
        if(licznik > 0) {
          setLicznik(licznik-1);
        }
        setWszystkieLicznik(wszystkielicznik - 1);
   }

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-900 rounded-lg shadow-lg space-y-4">
      <h1 ref={naglowek} className="text-2xl font-bold text-white">Moja lista zakupów</h1>
      
      <div className="flex gap-2">
        <input
          placeholder="Wpisz produkt i naciśnij zatwierdź"
          value={nowyProdukt}
          onChange={(e) => setNowyProdukt(e.target.value)}
          className="flex-1 px-3 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          ref={przycisk}
          onClick={() => dodaj(nowyProdukt, produkty, setProdukty, setNowyProdukt, setWszystkieLicznik)}
          className="px-4 py-2 bg-green-500 text-white font-semibold rounded hover:bg-green-600 transition"
        >
          Dodaj
        </button>
      </div>

      <ul className="space-y-2">
        {produkty.map((produkt, index) => (
          <li key={index} className="flex items-center justify-between bg-gray-800 p-2 rounded">
            <span ref={przekreslone} className="text-white">{produkt}</span>
            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                onChange={checkbox}
                className="h-4 w-4 text-blue-500 rounded"
              />
              <button
                onClick={() => usun(index)}
                className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Usuń
              </button>
            </div>
          </li>
        ))}
      </ul>

      <footer className="text-white">
        {licznik}/{wszystkielicznik} kupione
      </footer>
    </div>
  );
}

export default Zakupy;
