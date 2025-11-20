import React, { useState } from "react";

function Lista() {
    const [tekst, setTekst] = useState("");
    const [lista, setLista] = useState([]);
    const [filter, setFilter] = useState("wszystkie");

    function Dodaj() {
        if (tekst.trim() === "") return;
        setLista([...lista, { tekst, zrobione: false }]);
        setTekst("");
    }

    function UsunZListy(index) {
        const nowaLista = [...lista];
        nowaLista.splice(index, 1);
        setLista(nowaLista);
    }

    function ToggleZrobione(index) {
        const nowaLista = [...lista];
        nowaLista[index].zrobione = !nowaLista[index].zrobione;
        setLista(nowaLista);
    }

    function FiltrujListe() {
        if (filter === "aktywny") return lista.filter(item => !item.zrobione);
        if (filter === "zakonczone") return lista.filter(item => item.zrobione);
        return lista;
    }

    return (
        <div className="max-w-md mx-auto p-6 bg-gray-900 rounded-lg shadow-lg space-y-4">
            <div className="flex gap-2">
                <input
                    type="text"
                    value={tekst}
                    onChange={(e) => setTekst(e.target.value)}
                    placeholder="Wpisz zadanie"
                    className="flex-1 px-3 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    onClick={Dodaj}
                    className="px-4 py-2 bg-green-500 text-white font-semibold rounded hover:bg-green-600 transition"
                >
                    Dodaj
                </button>
            </div>

            <div className="flex gap-2 justify-center">
                <button
                    onClick={() => setFilter("wszystkie")}
                    className={`px-3 py-1 rounded ${filter === "wszystkie" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"} hover:bg-blue-600 transition`}
                >
                    Wszystkie
                </button>
                <button
                    onClick={() => setFilter("aktywny")}
                    className={`px-3 py-1 rounded ${filter === "aktywny" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"} hover:bg-blue-600 transition`}
                >
                    Aktywne
                </button>
                <button
                    onClick={() => setFilter("zakonczone")}
                    className={`px-3 py-1 rounded ${filter === "zakonczone" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"} hover:bg-blue-600 transition`}
                >
                    Zakończone
                </button>
            </div>

            <ul className="space-y-2">
                {FiltrujListe().map((item, index) => (
                    <li
                        key={index}
                        className="flex items-center justify-between bg-gray-800 p-2 rounded"
                    >
                        <span className={`${item.zrobione ? "line-through text-gray-400" : "text-white"}`}>
                            {item.tekst}
                        </span>
                        <div className="flex items-center gap-2">
                            <label className="flex items-center gap-1 text-white">
                                Wykonane
                                <input
                                    type="checkbox"
                                    checked={item.zrobione}
                                    onChange={() => ToggleZrobione(index)}
                                    className="h-4 w-4 text-blue-500 rounded"
                                />
                            </label>
                            <button
                                onClick={() => UsunZListy(index)}
                                className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                            >
                                Usuń
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export { Lista };
