import React, { useState } from "react";

function Figura() {
    const [liczba, setLiczba] = useState(1);
    const [content, setContent] = useState("");

    function Tworz() {
        let result = "";
        for (let i = 0; i < liczba; i++) {
            for (let j = 0; j < liczba; j++) {
                result += " + ";
            }
            result += "\n";
        }
        setContent(result);
    }

    return (
        <div className="p-4 bg-gray-800 rounded shadow-md space-y-2">
            <input
                min={1}
                max={50}
                type="number"
                value={liczba}
                onChange={(e) => setLiczba(Number(e.target.value))}
                className="w-16 px-2 py-1 rounded bg-gray-700 text-white border border-gray-600"
            />
            <button 
                onClick={Tworz} 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Rysuj
            </button>
            <pre className="bg-gray-900 p-2 rounded text-white">{content}</pre>
        </div>
    );
}

export { Figura };
