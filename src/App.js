import React, { useState } from "react";
import { Lista } from './Components/ToDo/ToDo.js';
import { Ksztalt } from './Components/Component/Component.js';
import { Position } from './Components/MotoGP/MotoGP.js';
import { Figura } from './Components/Figures/Figures.js';
import Zakupy from './Components/Shop/Shop.js';
import YouTube from "./Components/YouTube/Component.js";
import Main from './Components/Task9/Component.js';
import Maiin from './Components/szachy/Component.js';
import PlusButton from './Components/Buttons/PlusButton';
import MinusButton from './Components/Buttons/MinusButton';
import Maain from './Prototypes';
import "./index.css";

function App() {
  const [kartka, setKartka] = useState([]);
  const [kartkaDone, setKartkaDone] = useState([]);
  const [draggedIndex, setDraggedIndex] = useState(null);

  const kolory = ["green", "red", "blue"];

  function przycisk() {
    const nowaNotatka = {
      id: Date.now(),
      kolor: kolory[Math.floor(Math.random() * kolory.length)],
      tekst: "Nowe zadanie",
    };
    setKartka([...kartka, nowaNotatka]);
  }

  function usun(index, done = false) {
    if (done) {
      setKartkaDone(prev => prev.filter((_, i) => i !== index));
    } else {
      setKartka(prev => prev.filter((_, i) => i !== index));
    }
  }

  function zmienkolor(index, done = false) {
    const list = done ? [...kartkaDone] : [...kartka];
    const aktualnyKolor = list[index].kolor;
    const nextKolor = kolory[(kolory.indexOf(aktualnyKolor) + 1) % kolory.length];
    list[index].kolor = nextKolor;
    done ? setKartkaDone(list) : setKartka(list);
  }

  function przenies(index) {
    const newKartka = [...kartka];
    const nazwa = newKartka[index].tekst.innerHTML;
    const przeniesiona = newKartka.splice(index, 1)[0];
    setKartka(newKartka);
    setKartkaDone([...kartkaDone, przeniesiona]);
  }

  function handleDragStart(index) {
    setDraggedIndex(index);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleDrop(index) {
    if (draggedIndex === null) return;
    const updated = [...kartka];
    const draggedItem = updated.splice(draggedIndex, 1)[0];
    updated.splice(index, 0, draggedItem);
    setKartka(updated);
    setDraggedIndex(null);
  }

  const getTailwindColor = (color) => {
    switch(color) {
      case "red": return "bg-red-500";
      case "green": return "bg-green-500";
      case "blue": return "bg-blue-500";
      default: return "";
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">

      <div className="grid md:grid-cols-2 gap-6">
      <Ksztalt />
      <div className="flex gap-4 mb-6">
        <PlusButton />
        <MinusButton />
      </div>
      <Maiin/>
      <Maain />
      <Lista />
      <Position />
      <Figura />
      <Zakupy />
    </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Note Board</h1>
        <span className="text-gray-600">
          To-Do: {kartka.length} | Done: {kartkaDone.length}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        <section className="flex-1 bg-white p-4 rounded shadow-md">
          <h2 className="text-2xl font-semibold mb-4">To-Do</h2>
          <div className="flex flex-wrap gap-4">
            {kartka.map((k, index) => (
              <div
                key={k.id}
                className={`${getTailwindColor(k.kolor)} w-48 p-3 rounded shadow-md flex flex-col justify-between transition-colors duration-300`}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(index)}
              >
                <h4 className="font-bold text-white">{k.tekst}</h4>
                <p contentEditable className="italic text-gray-100 mt-2 mb-2">Wprowadź treść notatki</p>
                <div className="flex justify-between mt-2">
                  <button
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
                    onClick={() => przenies(index)}
                  >
                    →  
                  </button>
                  <button
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
                    onClick={() => zmienkolor(index)}
                  >
                    🎨
                  </button>
                  <button
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
                    onClick={() => usun(index)}
                  >
                    ✖
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={przycisk}
            className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            + Add note
          </button>
        </section>

        <section className="flex-1 bg-white p-4 rounded shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Done</h2>
          <div className="flex flex-wrap gap-4">
            {kartkaDone.map((k, index) => (
              <div
                key={k.id}
                className={`${getTailwindColor(k.kolor)} w-48 p-3 rounded shadow-md flex flex-col justify-between transition-colors duration-300`}
              >
                <h4 className="font-bold text-white">{k.tekst}</h4>
                <div className="flex justify-between mt-2">
                  <button
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
                    onClick={() => zmienkolor(index, true)}
                  >
                    🎨
                  </button>
                  <button
                    className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
                    onClick={() => usun(index, true)}
                  >
                    ✖
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <YouTube/>
    </div>
  );
}

export default App;
