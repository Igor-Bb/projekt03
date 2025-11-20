import React, { useRef, useState } from "react";

function Position() {
    const [tekst, setTekst] = useState("");
    const paragraf = useRef(null);

    function Dodaj() {
        if (!tekst.trim()) return;
        paragraf.current.innerText += `${tekst}\n`;
        setTekst("");
    }

    return (
        <div className="p-4 bg-gray-800 rounded shadow-md space-y-2">
            <input
                type="text"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
                className="px-2 py-1 w-full bg-gray-700 text-white border border-gray-600 rounded"
            />
            <button 
                onClick={Dodaj} 
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Dodaj
            </button>
            <p ref={paragraf} className="whitespace-pre-wrap text-white"></p>
        </div>
    );
}

export { Position };
