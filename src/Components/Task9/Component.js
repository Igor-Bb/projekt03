import React, {useState, useRef} from "react";
import '../../index.css';

function Main() {
    let thereisnospoon = false;
    let odpowiedz = prompt("Wpisz tekst:");
    sprawdz();

    function sprawdz() {
    if(odpowiedz) {
            switch(odpowiedz) {
                case "Red":
                    thereisnospoon = true;
                break;
                default:
            }
        }
    }

    console.log(`There is no spoon: ${thereisnospoon}`);
    return(
        <div>
            
        </div>
    );
}

export default Main;