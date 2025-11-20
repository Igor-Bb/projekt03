import React, { useRef, useState } from "react";

function Ksztalt() {
    const kwadrat = useRef(null);
    const [zmieniony, setZmieniony] = useState(false);

    function ZmianaKoloru() {
        kwadrat.current.classList.remove("bg-green-500");
        kwadrat.current.classList.add("bg-blue-500");
        setZmieniony(true);
    }

    function WrocKolor() {
        kwadrat.current.classList.remove("bg-blue-500");
        kwadrat.current.classList.add("bg-green-500");
        setZmieniony(false);
    }

    return (
        <div className="flex flex-col items-center gap-4 mt-6">
            <div
                ref={kwadrat}
                className="bg-green-500 w-24 h-24 transition-colors duration-300"
            ></div>
            {!zmieniony && (
                <button
                    onClick={ZmianaKoloru}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                    Zmień kolor na niebieski
                </button>
            )}
            {zmieniony && (
                <button
                    onClick={WrocKolor}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                >
                    Zmień kolor na zielony
                </button>
            )}
        </div>
    );
}

export { Ksztalt };
