
function Maain() {
    const warsztatPrototype = {};

    warsztatPrototype.napraw = function () {
        console.log(`Naprawiam samochód. Wykonał: ${this.imie}`);
    };

    const janek = Object.create(warsztatPrototype);
    janek.imie = 'Janek';

    const basia = Object.create(warsztatPrototype);
    basia.imie = 'Basia';

    const tomek = Object.create(warsztatPrototype);
    tomek.imie = 'Tomek';

    janek.napraw();  
    basia.napraw();  
    tomek.napraw(); 

    console.log(janek.napraw === basia.napraw);
} 

export default Maain;